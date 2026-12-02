import { createPrismaClient } from '../shared/infrastructure/prisma.ts';

const ROLE_URL_VARIABLES = [
  'DATABASE_URL',
  'COLLECTOR_DATABASE_URL',
  'COMPOSER_DATABASE_URL',
];
const LOCAL_HOSTS = ['127.0.0.1', 'localhost'];

function readRoleCredentials(variable: string): {
  role: string;
  password: string;
} {
  const value = process.env[variable];
  if (!value) {
    throw new Error(`${variable} is missing: check your .env`);
  }
  const url = new URL(value);
  const role = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);
  if (!role || !password) {
    throw new Error(`${variable} must contain a user and a password`);
  }
  return { role, password };
}

function alterRoleStatement(role: string, password: string): string {
  return `ALTER ROLE "${role.replaceAll('"', '""')}" LOGIN PASSWORD '${password.replaceAll("'", "''")}'`;
}

const ownerUrl = process.env['MIGRATION_DATABASE_URL'];
if (!ownerUrl) {
  throw new Error('MIGRATION_DATABASE_URL is missing: check your .env');
}
if (!LOCAL_HOSTS.includes(new URL(ownerUrl).hostname)) {
  throw new Error('Refusing to run: this script only targets a local database');
}

const owner = createPrismaClient('MIGRATION_DATABASE_URL');
try {
  for (const variable of ROLE_URL_VARIABLES) {
    const { role, password } = readRoleCredentials(variable);
    await owner.$executeRawUnsafe(alterRoleStatement(role, password));

    const client = createPrismaClient(variable);
    try {
      const [row] = await client.$queryRaw<
        { current_user: string }[]
      >`SELECT current_user`;
      console.log(
        `${role}: password set, login checked as ${row?.current_user}`
      );
    } finally {
      await client.$disconnect();
    }
  }
} finally {
  await owner.$disconnect();
}
