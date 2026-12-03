import { describe, it, expect } from 'vitest';
import { listThemes } from '../../../modules/digest/application/listThemes.ts';
import type { ThemeRepository } from '../../../modules/digest/application/themeRepository.ts';

describe('listThemes', () => {
  it('returns the themes sorted by default position', async () => {
    const themeRepository: ThemeRepository = {
      findAll: async () => [
        { id: 3, label: 'Backend', defaultPosition: 3 },
        { id: 1, label: 'Architecture', defaultPosition: 1 },
        { id: 2, label: 'Conception', defaultPosition: 2 },
      ],
    };

    expect(await listThemes(themeRepository)).toEqual([
      { id: 1, label: 'Architecture', defaultPosition: 1 },
      { id: 2, label: 'Conception', defaultPosition: 2 },
      { id: 3, label: 'Backend', defaultPosition: 3 },
    ]);
  });
});
