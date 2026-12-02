import { describe, it, expect } from 'vitest';
import type { ContentQuota } from '../../../modules/digest/domain/contentQuota.ts';
import {
  selectContents,
  type CandidateContent,
} from '../../../modules/digest/domain/selectContents.ts';

const THEME_OF_DAY = 5;
const AI_THEME = 7;
const OTHER_THEME = 3;

function on(date: string): Date {
  return new Date(`${date}T08:00:00Z`);
}

function content(
  id: number,
  overrides: Partial<CandidateContent> = {}
): CandidateContent {
  return {
    id,
    themeId: THEME_OF_DAY,
    sourceActive: true,
    publishedAt: on('2026-12-01'),
    collectedAt: on('2026-12-01'),
    ...overrides,
  };
}

function select(
  candidates: CandidateContent[],
  options: {
    quota?: ContentQuota;
    alreadyReceivedIds?: number[];
    themeOfDay?: number;
  } = {}
) {
  return selectContents({
    candidates,
    alreadyReceivedIds: options.alreadyReceivedIds ?? [],
    themeOfDay: options.themeOfDay ?? THEME_OF_DAY,
    aiThemeId: AI_THEME,
    quota: options.quota ?? { themeContents: 2, aiBonusContents: 0 },
  });
}

describe('selectContents', () => {
  it('keeps only the contents of the theme of the day, up to the quota', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-28') }),
      content(2, { themeId: OTHER_THEME, publishedAt: on('2026-12-01') }),
      content(3, { publishedAt: on('2026-11-29') }),
      content(4, { publishedAt: on('2026-11-30') }),
    ];

    expect(select(candidates).contentIds).toEqual([4, 3]);
  });

  it('never selects a content the user already received', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-30') }),
      content(2, { publishedAt: on('2026-11-29') }),
      content(3, { publishedAt: on('2026-11-28') }),
    ];

    expect(select(candidates, { alreadyReceivedIds: [1] }).contentIds).toEqual([
      2, 3,
    ]);
  });

  it('never selects a content from an inactive source', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-30'), sourceActive: false }),
      content(2, { publishedAt: on('2026-11-29') }),
      content(3, { publishedAt: on('2026-11-28') }),
    ];

    expect(select(candidates).contentIds).toEqual([2, 3]);
  });

  it('selects the most recent contents first', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-28') }),
      content(2, { publishedAt: on('2026-11-30') }),
      content(3, { publishedAt: on('2026-11-29') }),
    ];
    const quota = { themeContents: 3, aiBonusContents: 0 };

    expect(select(candidates, { quota }).contentIds).toEqual([2, 3, 1]);
  });

  it('uses the collection date when the publication date is missing', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-30') }),
      content(2, { publishedAt: null, collectedAt: on('2026-12-01') }),
    ];

    expect(select(candidates).contentIds).toEqual([2, 1]);
  });

  it('breaks ties on the same date with the highest id first', () => {
    const candidates = [content(1), content(2)];

    expect(select(candidates).contentIds).toEqual([2, 1]);
  });

  it('adds the AI bonus content after the theme contents on a regular day', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-30') }),
      content(2, { publishedAt: on('2026-11-29') }),
      content(3, { themeId: AI_THEME, publishedAt: on('2026-12-01') }),
    ];
    const quota = { themeContents: 2, aiBonusContents: 1 };

    expect(select(candidates, { quota })).toEqual({
      contentIds: [1, 2, 3],
      expectedCount: 3,
    });
  });

  it('adds no AI bonus content on the AI theme day', () => {
    const candidates = [
      content(1, { themeId: AI_THEME, publishedAt: on('2026-11-30') }),
      content(2, { themeId: AI_THEME, publishedAt: on('2026-11-29') }),
      content(3, { themeId: AI_THEME, publishedAt: on('2026-11-28') }),
      content(4, { themeId: AI_THEME, publishedAt: on('2026-11-27') }),
    ];
    const quota = { themeContents: 3, aiBonusContents: 0 };

    expect(
      select(candidates, { quota, themeOfDay: AI_THEME }).contentIds
    ).toEqual([1, 2, 3]);
  });

  it('returns a shorter digest when contents are missing, without using other themes', () => {
    const candidates = [
      content(1, { publishedAt: on('2026-11-30') }),
      content(2, { themeId: OTHER_THEME, publishedAt: on('2026-11-30') }),
      content(3, { themeId: AI_THEME, publishedAt: on('2026-11-30') }),
    ];
    const quota = { themeContents: 3, aiBonusContents: 1 };

    expect(select(candidates, { quota })).toEqual({
      contentIds: [1, 3],
      expectedCount: 4,
    });
  });
});
