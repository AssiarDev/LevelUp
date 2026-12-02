import { describe, it, expect } from 'vitest';
import {
  InvalidRotationError,
  Rotation,
  type RotationEntry,
} from '../../../modules/digest/domain/rotation.ts';

const THEME_IDS = [1, 2, 3, 4, 5, 6, 7];

const VALID_ENTRIES: RotationEntry[] = [
  { themeId: 3, position: 1 },
  { themeId: 1, position: 2 },
  { themeId: 7, position: 3 },
  { themeId: 5, position: 4 },
  { themeId: 2, position: 5 },
  { themeId: 6, position: 6 },
  { themeId: 4, position: 7 },
];

describe('Rotation', () => {
  describe('create', () => {
    it('rejects a rotation with 6 entries', () => {
      const sixEntries = VALID_ENTRIES.slice(0, 6);
      expect(() => Rotation.create(sixEntries, THEME_IDS)).toThrow(
        InvalidRotationError
      );
    });

    it('rejects a theme used twice', () => {
      const themeTwice = VALID_ENTRIES.map((entry) =>
        entry.position === 7 ? { ...entry, themeId: 1 } : entry
      );
      expect(() => Rotation.create(themeTwice, THEME_IDS)).toThrow(
        InvalidRotationError
      );
    });

    it('rejects a position used twice', () => {
      const positionTwice = VALID_ENTRIES.map((entry) =>
        entry.position === 7 ? { ...entry, position: 1 as const } : entry
      );
      expect(() => Rotation.create(positionTwice, THEME_IDS)).toThrow(
        InvalidRotationError
      );
    });

    it('rejects a theme outside the catalog', () => {
      const unknownTheme = VALID_ENTRIES.map((entry) =>
        entry.position === 7 ? { ...entry, themeId: 99 } : entry
      );
      expect(() => Rotation.create(unknownTheme, THEME_IDS)).toThrow(
        InvalidRotationError
      );
    });

    it('accepts the 7 catalog themes at positions 1 to 7', () => {
      expect(() => Rotation.create(VALID_ENTRIES, THEME_IDS)).not.toThrow();
    });
  });

  describe('themeOf', () => {
    const rotation = Rotation.create(VALID_ENTRIES, THEME_IDS);

    it.each([
      { weekday: 1, themeId: 3 },
      { weekday: 2, themeId: 1 },
      { weekday: 3, themeId: 7 },
      { weekday: 4, themeId: 5 },
      { weekday: 5, themeId: 2 },
      { weekday: 6, themeId: 6 },
      { weekday: 7, themeId: 4 },
    ] as const)(
      'gives theme $themeId on weekday $weekday',
      ({ weekday, themeId }) => {
        expect(rotation.themeOf(weekday)).toBe(themeId);
      }
    );
  });
});
