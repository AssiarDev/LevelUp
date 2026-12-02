import type { Weekday } from './parisDay.ts';

export type RotationEntry = { themeId: number; position: Weekday };

export class InvalidRotationError extends Error {}

const ROTATION_LENGTH = 7;

function hasDuplicates<T>(values: T[]): boolean {
  return new Set(values).size !== values.length;
}

export class Rotation {
  private constructor(private readonly entries: readonly RotationEntry[]) {}

  /**
   * Builds a rotation, after checking that it is valid.
   * @param entries - The 7 themes of the user, each with its day of the week
   * @param themeIds - The ids of the themes of the catalog
   * @returns A rotation that is valid by construction
   * @throws InvalidRotationError if the rotation does not hold the 7 catalog themes, each once, at positions 1 to 7
   */
  static create(entries: RotationEntry[], themeIds: number[]): Rotation {
    if (entries.length !== ROTATION_LENGTH) {
      throw new InvalidRotationError(
        `Rotation must contain ${ROTATION_LENGTH} entries`
      );
    }

    if (hasDuplicates(entries.map((entry) => entry.themeId))) {
      throw new InvalidRotationError(
        'Each theme must appear once in the rotation'
      );
    }

    if (hasDuplicates(entries.map((entry) => entry.position))) {
      throw new InvalidRotationError(
        'Each position must appear once in the rotation'
      );
    }

    if (!entries.every((entry) => themeIds.includes(entry.themeId))) {
      throw new InvalidRotationError(
        'Each theme of the rotation must belong to the catalog'
      );
    }

    return new Rotation(entries);
  }

  /**
   * Gives the theme a user follows on a given day of the week.
   * @param weekday - The day, from 1 (Monday) to 7 (Sunday)
   * @returns The id of the theme placed at that position
   * @example
   * rotation.themeOf(4); // the theme of Thursday
   */
  themeOf(weekday: Weekday): number {
    const entry = this.entries.find((entry) => entry.position === weekday);
    if (!entry) {
      throw new Error(`No theme at position ${weekday} in the rotation`);
    }
    return entry.themeId;
  }
}
