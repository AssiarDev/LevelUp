import type { AppDependencies } from './app.ts';
import { PrismaThemeRepository } from './modules/digest/infrastructure/prismaThemeRepository.ts';
import { createPrismaClient } from './shared/infrastructure/prisma.ts';

/**
 * Builds the real dependencies of the API, connected with the levelup_api role.
 * @returns The adapters to give to createApp
 */
export function createDependencies(): AppDependencies {
  const prisma = createPrismaClient();
  return {
    themeRepository: new PrismaThemeRepository(prisma),
  };
}
