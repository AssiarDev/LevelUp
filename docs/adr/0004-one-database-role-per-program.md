# 0004. One PostgreSQL role per program

- Status: Accepted
- Date: 2026-12-02

## Context

The API, the collection job and the composition job do not need the same data. Collection and composition must never read emails or password hashes.

## Options considered

1. A single application user with full access
2. One role per program, with per-table and per-column grants

## Decision

The `database_roles` migration creates three roles, `NOLOGIN`:

| Role                | Access                                                                                                          |
| ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `levelup_api`       | Accounts, rotations and digests; read-only catalog; can only update `digests.validated_at` and `sources.active` |
| `levelup_collector` | Sources and contents; no access to `users`                                                                      |
| `levelup_composer`  | Three columns of `users`, rotations; writes digests                                                             |

Passwords are set per environment, outside git. In production, only `levelup_api` can log in.

## Consequences

- A compromised job cannot read credentials.
- One connection URL per program and per environment.
- Every migration that creates a table contains its own `GRANT` statements.
- The composer must always list its fields (`select`) on `users`: `SELECT *` is denied.
