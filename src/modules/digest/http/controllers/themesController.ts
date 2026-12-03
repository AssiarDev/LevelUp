import type { RequestHandler } from 'express';
import { listThemes } from '../../application/listThemes.ts';
import type { ThemeRepository } from '../../application/themeRepository.ts';

/**
 * Builds the handler of GET /themes, which answers the themes in their default order.
 * @param themeRepository - Where the themes are read from
 * @returns The Express handler
 */
export function listThemesController(
  themeRepository: ThemeRepository
): RequestHandler {
  return async (_req, res) => {
    res.json(await listThemes(themeRepository));
  };
}
