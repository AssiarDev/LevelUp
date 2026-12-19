# Architecture Decision Records

Each file records one significant decision: its context, the options considered, the choice and its consequences. Format: [MADR](https://adr.github.io/madr/).

An accepted ADR is never edited. When a decision changes, a new ADR replaces it, and the old one is marked `Superseded by NNNN`.

| ADR                                           | Decision                                                      | Status                                                                           |
| --------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [0001](0001-modular-monolith.md)              | Modular monolith with three modules                           | Accepted                                                                         |
| [0002](0002-light-hexagonal-architecture.md)  | Light hexagonal architecture                                  | Accepted                                                                         |
| [0003](0003-postgresql.md)                    | PostgreSQL as the database                                    | Accepted                                                                         |
| [0004](0004-one-database-role-per-program.md) | One PostgreSQL role per program                               | Accepted                                                                         |
| [0005](0005-collection-apart-from-api.md)     | Content collection runs apart from the API                    | Accepted, not implemented yet                                                    |
| [0006](0006-idempotent-digest-composition.md) | Idempotent daily digest composition with three triggers       | Accepted                                                                         |
| [0007](0007-jwt-in-httponly-cookie.md)        | Authentication with a JWT in an httpOnly cookie               | Accepted, not implemented yet                                                    |
| [0008](0008-prisma-orm.md)                    | Prisma 7 as the ORM                                           | Accepted                                                                         |
| [0009](0009-render-and-neon-hosting.md)       | Hosting on Render (API) and Neon (database)                   | Accepted, migrations part superseded by [0013](0013-ci-production-migrations.md) |
| [0010](0010-sequential-integer-ids.md)        | Sequential integer ids                                        | Accepted                                                                         |
| [0011](0011-paris-day.md)                     | The digest day is computed in Europe/Paris by the application | Accepted                                                                         |
| [0012](0012-test-strategy.md)                 | Test strategy                                                 | Accepted, integration tests not implemented yet                                  |
| [0013](0013-ci-production-migrations.md)      | Production migrations run by the CI before the deploy         | Accepted                                                                         |
