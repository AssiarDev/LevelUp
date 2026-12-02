import { describe, it, expect } from 'vitest';
import { contentQuota } from '../../../modules/digest/domain/contentQuota.ts';

describe('contentQuota', () => {
  it.each([
    { duration: 10, themeContents: 2 },
    { duration: 15, themeContents: 3 },
    { duration: 20, themeContents: 4 },
    { duration: 30, themeContents: 6 },
  ] as const)(
    'on a regular day, gives $themeContents theme contents and 1 AI bonus content for $duration minutes',
    ({ duration, themeContents }) => {
      expect(contentQuota(duration, false)).toEqual({
        themeContents,
        aiBonusContents: 1,
      });
    }
  );

  it.each([
    { duration: 10, themeContents: 3 },
    { duration: 15, themeContents: 4 },
    { duration: 20, themeContents: 5 },
    { duration: 30, themeContents: 7 },
  ] as const)(
    'on the AI theme day, gives $themeContents theme contents and no AI bonus content for $duration minutes',
    ({ duration, themeContents }) => {
      expect(contentQuota(duration, true)).toEqual({
        themeContents,
        aiBonusContents: 0,
      });
    }
  );
});
