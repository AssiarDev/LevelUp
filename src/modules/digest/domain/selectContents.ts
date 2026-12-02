import type { ContentQuota } from './contentQuota.ts';

export type CandidateContent = {
  id: number;
  themeId: number;
  sourceActive: boolean;
  publishedAt: Date | null;
  collectedAt: Date;
};

export type ContentSelection = { contentIds: number[]; expectedCount: number };

export type SelectContentsParams = {
  candidates: CandidateContent[];
  alreadyReceivedIds: number[];
  themeOfDay: number;
  aiThemeId: number;
  quota: ContentQuota;
};

function recency(content: CandidateContent): number {
  return (content.publishedAt ?? content.collectedAt).getTime();
}

function mostRecentFirst(a: CandidateContent, b: CandidateContent): number {
  return recency(b) - recency(a) || b.id - a.id;
}

function pickMostRecent(
  contents: CandidateContent[],
  themeId: number,
  count: number
): number[] {
  return contents
    .filter((content) => content.themeId === themeId)
    .toSorted(mostRecentFirst)
    .slice(0, count)
    .map((content) => content.id);
}

/**
 * Chooses the contents of a user's daily digest.
 * Only contents from active sources that the user never received are eligible.
 * The most recent theme contents come first, then the AI bonus contents.
 * When contents are missing, the digest is shorter: it is never completed with other themes.
 * @param params - The candidate contents, the ids the user already received, the theme of the day, the AI theme and the quota
 * @returns The selected content ids, in digest order, and the number of contents expected
 * @example
 * selectContents({ candidates, alreadyReceivedIds: [12], themeOfDay: 5, aiThemeId: 7, quota: { themeContents: 3, aiBonusContents: 1 } });
 * // { contentIds: [41, 38, 30, 52], expectedCount: 4 }
 */
export function selectContents({
  candidates,
  alreadyReceivedIds,
  themeOfDay,
  aiThemeId,
  quota,
}: SelectContentsParams): ContentSelection {
  const received = new Set(alreadyReceivedIds);
  const eligible = candidates.filter(
    (content) => content.sourceActive && !received.has(content.id)
  );

  return {
    contentIds: [
      ...pickMostRecent(eligible, themeOfDay, quota.themeContents),
      ...pickMostRecent(eligible, aiThemeId, quota.aiBonusContents),
    ],
    expectedCount: quota.themeContents + quota.aiBonusContents,
  };
}
