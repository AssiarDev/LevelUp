# Contributing to LevelUp

## Workflow

1. Start from an up-to-date `main`, then create a short-lived branch: `feat/…`, `fix/…`, `chore/…`, `docs/…` or `ci/…`
2. Open a pull request to `main`: the CI checks the commits, types, formatting, tests and build
3. Squash and merge, with a Conventional Commits title, then delete the branch

After each merge, the CI applies pending migrations to the production database, then publishes a new version (tag and changelog) when a `feat` or a `fix` was added. Render deploys once every check has passed ([ADR 0013](docs/adr/0013-ci-production-migrations.md)). Run `git pull` on `main` to get the version commit.

## Commits

- In English, following [Conventional Commits](https://www.conventionalcommits.org/): `feat(digest): add streak rule`

## Git hooks

`mise run hooks:install` installs two hooks:

- `commit-msg` rejects a message that does not follow Conventional Commits
- `pre-commit` runs the type check and the formatting check

The tests do not run before each commit: the CI runs them on every pull request. Run `npm test` before pushing.

After a change to `cog.toml`, run `mise run hooks:install` again: the hooks are copies.

## Database

Development passwords are personal: everyone picks their own in their `.env`, then runs `npm run db:dev-roles`. To generate one:

```bash
node -e "console.log(require('node:crypto').randomBytes(24).toString('base64url'))"
```

An applied migration is never edited: every change goes through a new migration (`npx prisma migrate dev --name …`). A migration that creates a table also contains its `GRANT` statements for the roles that need it.

### Backward-compatible migrations

The CI applies migrations before Render deploys the new code, so the code currently in production runs on the new schema until the deploy ends. Every migration must keep that code working (expand and contract):

1. **Expand**: add the new column or table, keep the old one, and make the code use the new shape.
2. **Contract**: in a later pull request, once no deployed code uses the old shape, remove it.

Never rename or drop a column or a table in a single migration.

### Manual fallback

Only when the CI cannot apply a migration, for example to check the state of production or to mark a failed migration as rolled back. The owner's URL comes from Bitwarden (entry "Neon neondb_owner") and is set for a single command only: never `export` it, never write it to a file. The local `.env` does not override it.

```bash
MIGRATION_DATABASE_URL="$(bw get password 'Neon neondb_owner')" npx prisma migrate status
MIGRATION_DATABASE_URL="$(bw get password 'Neon neondb_owner')" npx prisma migrate resolve --rolled-back <migration_name>
bw lock
```

Before marking a failed migration as rolled back, undo by hand any change it already made. Then fix its `migration.sql` (it was never applied, so editing it is allowed) and merge the fix: the CI applies it again.
