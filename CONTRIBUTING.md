# Contributing to LevelUp

## Workflow

1. Start from an up-to-date `main`, then create a short-lived branch: `feat/…`, `fix/…`, `chore/…`, `docs/…` or `ci/…`
2. Open a pull request to `main`: the CI checks the commits, types, formatting, tests and build
3. Squash and merge, with a Conventional Commits title, then delete the branch

After each merge, the CI publishes a new version (tag and changelog) when a `feat` or a `fix` was added. Run `git pull` on `main` to get the version commit.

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
