import { Router } from 'express';
import type { ThemeRepository } from '../../application/themeRepository.ts';
import { listThemesController } from '../controllers/themesController.ts';

/**
 * Builds the router of the themes.
 * @param themeRepository - Where the themes are read from
 * @returns A router that serves GET /themes
 */
export function createThemesRouter(themeRepository: ThemeRepository): Router {
  const router = Router();
  router.get('/themes', listThemesController(themeRepository));
  return router;
}
