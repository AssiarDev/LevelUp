const VARIABLE = 'MIGRATION_DATABASE_URL';

function parseDatabaseUrl(value: string | undefined): URL {
  if (!value || !URL.canParse(value)) {
    console.error(`${VARIABLE} is not a valid URL`);
    process.exit(1);
  }
  return new URL(value);
}

function connectionSecrets(url: URL): Set<string> {
  const [endpointId = ''] = url.hostname.split('.');
  const parts = [url.hostname, endpointId, url.username, url.password];
  return new Set(
    parts
      .flatMap((part) => [part, decodeURIComponent(part)])
      .filter((part) => part !== '')
  );
}

const url = parseDatabaseUrl(process.env[VARIABLE]);
for (const secret of connectionSecrets(url)) {
  console.log(`::add-mask::${secret}`);
}
