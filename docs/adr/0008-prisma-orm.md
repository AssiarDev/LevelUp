# 0008. Prisma 7 as the ORM

- Status: Accepted
- Date: 2026-11-27

## Context

The schema evolves with each module, and data must never be lost. Queries must be typed, to match the strict TypeScript setup.

## Options considered

1. Prisma
2. Drizzle
3. Kysely
4. Raw SQL with `pg`

## Decision

Prisma 7 with `@prisma/adapter-pg`:

- versioned migrations in `prisma/migrations`, never edited once applied
- `CHECK` constraints, roles and reference data written by hand in `--create-only` migrations
- the version is held at `^7`, since the `latest` npm tag pointed to an 8.0 release candidate

## Consequences

- Typed client, migrations replayed identically in every environment, relations loaded in one query with `include` (no N+1).
- Prisma cannot express `CHECK` constraints or grants: some SQL is written by hand.
- The abstraction hides the SQL: generated queries must be checked.
- Migrations need the owner's direct connection, not the pooled one (see [0009](0009-render-and-neon-hosting.md)).
