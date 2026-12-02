export type WatchDuration = 10 | 15 | 20 | 30;

export type ContentQuota = { themeContents: number; aiBonusContents: number };

const THEME_CONTENTS: Record<WatchDuration, number> = {
  10: 2,
  15: 3,
  20: 4,
  30: 6,
};

const AI_BONUS_CONTENTS = 1;

/**
 * Computes how many contents a daily digest holds, from the user's watch duration.
 * On a regular day, the digest holds the theme contents plus one AI bonus content.
 * On the AI theme day, the bonus becomes one more theme content: the total stays the same.
 * @param duration - The user's daily watch duration, in minutes
 * @param isAiThemeDay - Whether the theme of the day is "IA et transverse"
 * @returns The number of theme contents and the number of AI bonus contents
 * @example
 * contentQuota(15, false); // { themeContents: 3, aiBonusContents: 1 }
 * contentQuota(15, true); // { themeContents: 4, aiBonusContents: 0 }
 */
export function contentQuota(
  duration: WatchDuration,
  isAiThemeDay: boolean
): ContentQuota {
  const regularThemeContents = THEME_CONTENTS[duration];

  if (isAiThemeDay) {
    return {
      themeContents: regularThemeContents + AI_BONUS_CONTENTS,
      aiBonusContents: 0,
    };
  }
  return {
    themeContents: regularThemeContents,
    aiBonusContents: AI_BONUS_CONTENTS,
  };
}
