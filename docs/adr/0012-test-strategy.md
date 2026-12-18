# 0012. Test strategy

- Status: Accepted (integration tests not implemented yet)
- Date: 2026-12-02

## Context

The rules that would produce a wrong digest (size, theme of the day, selection, Paris day, streak) are the most critical code. Tests must run without a database, locally and in CI.

## Options considered

1. Mostly end-to-end tests against a shared database
2. A test pyramid: pure domain tests, use cases with fakes, routes with Supertest, integration tests in a disposable database

## Decision

| Level                        | How it is tested                                                                                                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Domain                       | TDD (red, green, refactor), no test doubles                                                                                                                         |
| Application                  | Fake repositories that implement the ports                                                                                                                          |
| HTTP                         | Supertest on a single router, without opening a port                                                                                                                |
| Integration (planned, LU-50) | Testcontainers with PostgreSQL 17, migrations applied in a Vitest `globalSetup`, Prisma repositories and role grants tested, run by `npm run test:int` and a CI job |

## Consequences

- Fast and deterministic tests (51 today).
- Prisma adapters and role grants are only checked by hand until LU-50 lands.
- Integration tests need Docker, locally and in CI.
