import type { Theme } from '../domain/theme.ts';

export interface ThemeRepository {
  findAll(): Promise<Theme[]>;
}
