# 0006. Idempotent daily digest composition with three triggers

- Status: Accepted
- Date: 2026-12-02

## Context

The October needs document required a 9 AM notification and an AI summary ready before 9 AM, which forced everything to be prepared in advance. The November scope removed both from the MVP.

Users must still get a digest right after onboarding and every morning, even if a scheduled job fails.

## Options considered

1. Compose every digest in a 9 AM batch
2. Compose only when the user reads their digest
3. One idempotent use case, called by several triggers

## Decision

`composeDailyDigest(userId, date)` returns the existing digest, or composes and stores it. It is called:

1. at the end of onboarding, so the first digest is ready immediately
2. by the morning workflow, after collection
3. on read, when the digest is missing (safety net)

`UNIQUE (user_id, date)` prevents duplicates when two triggers run at the same time.

## Consequences

- The rule is written and tested once; only the entry points differ.
- The digest is always readable, even if the morning job fails.
- Digests may be composed for inactive users. Possible optimization: compose only for recently active users.
- The morning job runs in UTC and must compute the day in `Europe/Paris` (see [0011](0011-paris-day.md)).
