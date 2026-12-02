export type Streak = {
  currentStreak: number;
  seriesProgress: number;
  completedSeries: number;
};

const SERIES_LENGTH = 7;
const DAY_IN_MS = 24 * 60 * 60 * 1000;

function toDayNumber(day: string): number {
  return Date.parse(`${day}T00:00:00Z`) / DAY_IN_MS;
}

/**
 * Computes the progression of a user from the days they validated their watch.
 * The streak counts the consecutive validated days up to today, or up to yesterday while today is not validated yet.
 * A series is completed every 7 consecutive days; a missed day resets the streak, completed series are kept.
 * @param validatedDays - The validated days, as YYYY-MM-DD (Paris days), in any order
 * @param today - The current day, as YYYY-MM-DD (Paris day)
 * @returns The current streak, the progress in the current series (1 to 7, 0 without streak) and the completed series
 * @example
 * computeStreak(['2026-12-09', '2026-12-10'], '2026-12-10');
 * // { currentStreak: 2, seriesProgress: 2, completedSeries: 0 }
 */
export function computeStreak(validatedDays: string[], today: string): Streak {
  const days = [...new Set(validatedDays.map(toDayNumber))].toSorted(
    (a, b) => a - b
  );

  let completedSeries = 0;
  let runLength = 0;
  let lastDay: number | undefined;

  for (const day of days) {
    runLength =
      lastDay !== undefined && day === lastDay + 1 ? runLength + 1 : 1;
    if (runLength % SERIES_LENGTH === 0) {
      completedSeries += 1;
    }
    lastDay = day;
  }

  const todayNumber = toDayNumber(today);
  const isAlive =
    lastDay !== undefined &&
    (lastDay === todayNumber || lastDay === todayNumber - 1);
  const currentStreak = isAlive ? runLength : 0;
  const seriesProgress =
    currentStreak === 0 ? 0 : ((currentStreak - 1) % SERIES_LENGTH) + 1;

  return { currentStreak, seriesProgress, completedSeries };
}
