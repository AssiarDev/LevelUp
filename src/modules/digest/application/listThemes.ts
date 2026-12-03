import type { Theme } from '../domain/theme.ts';
import type { ThemeRepository } from './themeRepository.ts';

/**
 * Lists the themes of Level Up in their default order, the one suggested during onboarding.
 * @param themeRepository - Where the themes are read from
 * @returns The themes, sorted by default position (1 = Monday, 7 = Sunday)
 */
export async function listThemes(
  themeRepository: ThemeRepository
): Promise<Theme[]> {
  const themes = await themeRepository.findAll();

  return themes.toSorted((a, b) => a.defaultPosition - b.defaultPosition);
}
