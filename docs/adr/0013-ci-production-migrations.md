# 0013. Production migrations run by the CI before the deploy

- Status: Accepted
- Date: 2026-12-19
- Supersedes: the migrations part of [0009](0009-render-and-neon-hosting.md)

## Context

Render deploys every commit of `main` once all its CI checks pass (see [0009](0009-render-and-neon-hosting.md)), but `prisma migrate deploy` was run by hand from a local machine, after the merge. In between, the new code could run on the old schema and answer 500.

Render's Pre-Deploy Command would run migrations before each deploy, but it is only available on paid instances. Render treats a check as passed when its conclusion is `success`, `neutral` or `skipped`, and does not deploy a commit with a failed check or with no check at all.

The repository is public: Actions logs can be read by anyone.

## Options considered

1. Keep running migrations from a local machine
2. Render Pre-Deploy Command
3. A CI job that migrates before the deploy, with the owner's URL as a repository secret
4. The same job, with the owner's URL as a secret of a GitHub environment restricted to `main`

## Decision

Option 4:

- A `migrate` job runs `prisma migrate deploy` on every push to `main`, after all other checks. Since Render waits for every check, the migration always ends before the deploy starts.
- The owner's direct URL is the `MIGRATION_DATABASE_URL` secret of the `production` environment. Only `main` can deploy to it, and only jobs that declare it can read it. No reviewer is required: with a single developer, it would block every merge. Bitwarden stays the source of truth.
- The secret is only given to the two steps that need it, not to `npm ci`.
- `src/scripts/maskDatabaseUrl.ts` masks the host, the Neon endpoint id, the user and the password before Prisma runs. Prisma prints the host on every run and the user on authentication errors, while GitHub only masks the full secret value.
- A `concurrency` group runs one migration at a time, and never cancels a running one.
- `release` depends on `migrate`: a failed migration blocks the version bump and the deploy.
- Every migration stays backward compatible with the code currently deployed (expand and contract). The manual fallback with `bw` is described in `CONTRIBUTING.md`.

## Consequences

- No manual step after a merge, and no window where new code runs on the old schema.
- The previous code runs on the new schema until the deploy ends. Renaming or dropping a column takes two releases: add and backfill first, remove once no deployed code uses the old shape.
- The `if` of `migrate` must stay true on every push to `main`: a skipped `migrate` would count as passed, and Render would deploy without migrating.
- When several merges follow each other, a pending `migrate` run is replaced by the newest one. The intermediate commit is not deployed; the next run applies every pending migration and deploys.
- A migration that fails halfway is recorded as failed and blocks every later deploy until it is resolved by hand with `prisma migrate resolve`.
- The owner's URL now lives in two places: a password rotation updates Bitwarden and the GitHub secret.
- The version commit pushed by `release` triggers no workflow, so it has no check and Render never deploys it. Render deploys the merge commit, whose code is the same.
- Pull requests never run `migrate` and cannot read the secret, including those from forks.
