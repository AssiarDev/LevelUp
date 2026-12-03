import express, { type Express } from 'express';
import type { ThemeRepository } from './modules/digest/application/themeRepository.ts';
import { createThemesRouter } from './modules/digest/http/routes/themesRoute.ts';
import { healthRouter } from './shared/http/health.ts';
import { swaggerRouter } from './shared/http/swagger.ts';

export type AppDependencies = { themeRepository: ThemeRepository };

/**
 * Builds the Express application from its dependencies, without opening any connection.
 * @param deps - The adapters the routes need
 * @returns The application, ready to listen or to be tested
 */
export function createApp(deps: AppDependencies): Express {
  const app = express();
  app.use(healthRouter);
  app.use(swaggerRouter);
  app.use(createThemesRouter(deps.themeRepository));
  return app;
}
