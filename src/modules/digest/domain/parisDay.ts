export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ParisDay = { date: string; weekday: Weekday };

const PARIS_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday: 'short',
});

const WEEKDAYS: Record<string, Weekday> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

function readPart(
  parts: Intl.DateTimeFormatPart[],
  type: Intl.DateTimeFormatPartTypes
): string {
  const part = parts.find((p) => p.type === type);
  if (!part) {
    throw new Error(`Missing ${type} in the Paris date`);
  }
  return part.value;
}

/**
 * Gives the calendar day and the weekday of an instant, as seen in Paris.
 * Daylight saving time is handled: the same UTC hour can fall on two different days.
 * @param instant - The moment to convert
 * @returns The day as YYYY-MM-DD, and the weekday from 1 (Monday) to 7 (Sunday)
 * @example
 * parisDay(new Date('2026-12-06T23:30:00Z')); // { date: '2026-12-07', weekday: 1 }
 */
export function parisDay(instant: Date): ParisDay {
  const parts = PARIS_FORMATTER.formatToParts(instant);

  const date = `${readPart(parts, 'year')}-${readPart(parts, 'month')}-${readPart(parts, 'day')}`;

  const weekdayName = readPart(parts, 'weekday');
  const weekday = WEEKDAYS[weekdayName];
  if (weekday === undefined) {
    throw new Error(`Unknown weekday: ${weekdayName}`);
  }

  return { date, weekday };
}
