import { describe, it, expect } from 'vitest';
import { computeStreak } from '../../../modules/digest/domain/computeStreak.ts';

const TODAY = '2026-12-10';

describe('computeStreak', () => {
  it('is empty when no day was validated', () => {
    expect(computeStreak([], TODAY)).toEqual({
      currentStreak: 0,
      seriesProgress: 0,
      completedSeries: 0,
    });
  });

  it('counts today when it is validated', () => {
    expect(computeStreak(['2026-12-10'], TODAY)).toEqual({
      currentStreak: 1,
      seriesProgress: 1,
      completedSeries: 0,
    });
  });

  it('counts consecutive validated days ending today', () => {
    expect(
      computeStreak(['2026-12-08', '2026-12-09', '2026-12-10'], TODAY)
    ).toEqual({ currentStreak: 3, seriesProgress: 3, completedSeries: 0 });
  });

  it('keeps the streak alive while today is not validated yet', () => {
    expect(computeStreak(['2026-12-08', '2026-12-09'], TODAY)).toEqual({
      currentStreak: 2,
      seriesProgress: 2,
      completedSeries: 0,
    });
  });

  it('resets the streak when yesterday was missed', () => {
    expect(computeStreak(['2026-12-07', '2026-12-08'], TODAY)).toEqual({
      currentStreak: 0,
      seriesProgress: 0,
      completedSeries: 0,
    });
  });

  it('restarts the count after a missed day', () => {
    expect(
      computeStreak(
        ['2026-12-05', '2026-12-06', '2026-12-08', '2026-12-09', '2026-12-10'],
        TODAY
      )
    ).toEqual({ currentStreak: 3, seriesProgress: 3, completedSeries: 0 });
  });

  it('completes a series after 7 consecutive days', () => {
    const sevenDays = [
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
      '2026-12-07',
      '2026-12-08',
      '2026-12-09',
      '2026-12-10',
    ];

    expect(computeStreak(sevenDays, TODAY)).toEqual({
      currentStreak: 7,
      seriesProgress: 7,
      completedSeries: 1,
    });
  });

  it('starts a new series the day after a completed one', () => {
    const eightDays = [
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
      '2026-12-07',
      '2026-12-08',
      '2026-12-09',
      '2026-12-10',
    ];

    expect(computeStreak(eightDays, TODAY)).toEqual({
      currentStreak: 8,
      seriesProgress: 1,
      completedSeries: 1,
    });
  });

  it('keeps the series completed before a missed day', () => {
    const days = [
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
      '2026-12-07',
      '2026-12-09',
      '2026-12-10',
    ];

    expect(computeStreak(days, TODAY)).toEqual({
      currentStreak: 2,
      seriesProgress: 2,
      completedSeries: 1,
    });
  });

  it('counts consecutive days across two months', () => {
    expect(computeStreak(['2026-11-30', '2026-12-01'], '2026-12-01')).toEqual({
      currentStreak: 2,
      seriesProgress: 2,
      completedSeries: 0,
    });
  });

  it('ignores the order of the days and a day given twice', () => {
    expect(
      computeStreak(['2026-12-10', '2026-12-09', '2026-12-10'], TODAY)
    ).toEqual({ currentStreak: 2, seriesProgress: 2, completedSeries: 0 });
  });
});
