import { describe, it, expect } from 'vitest';
import { parisDay } from '../../../modules/digest/domain/parisDay.ts';

describe('parisDay', () => {
  it.each([
    { instant: '2026-12-02T12:00:00Z', date: '2026-12-02', weekday: 3 },
    { instant: '2026-12-06T22:59:00Z', date: '2026-12-06', weekday: 7 },
    { instant: '2026-12-06T23:30:00Z', date: '2026-12-07', weekday: 1 },
    { instant: '2026-07-12T21:59:00Z', date: '2026-07-12', weekday: 7 },
    { instant: '2026-07-12T22:30:00Z', date: '2026-07-13', weekday: 1 },
    { instant: '2026-03-29T22:30:00Z', date: '2026-03-30', weekday: 1 },
    { instant: '2026-10-25T22:30:00Z', date: '2026-10-25', weekday: 7 },
  ])(
    'turns $instant into $date (weekday $weekday) in Paris',
    ({ instant, date, weekday }) => {
      expect(parisDay(new Date(instant))).toEqual({ date, weekday });
    }
  );
});
