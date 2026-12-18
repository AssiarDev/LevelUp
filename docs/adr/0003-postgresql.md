# 0003. PostgreSQL as the database

- Status: Accepted
- Date: 2026-11-27

## Context

The data is highly relational: users, rotations, themes, sources, contents and digests. Some business rules must hold even if the code has a bug:

- one digest per user and per day
- a content is collected only once
- the watch duration is 10, 15, 20 or 30 minutes

## Options considered

1. PostgreSQL
2. MongoDB
3. SQLite

## Decision

PostgreSQL 17: in Docker Compose locally (`127.0.0.1:5433`), on Neon in production.

Business invariants are also enforced by the database: `UNIQUE (user_id, date)`, `UNIQUE (url)`, foreign keys and named `CHECK` constraints.

## Consequences

- The database is the last safety net, behind domain validation and Zod.
- The schema is more rigid than with a document store: every change goes through a migration.
- Database roles with per-column grants become possible (see [0004](0004-one-database-role-per-program.md)).
