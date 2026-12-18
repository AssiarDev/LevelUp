# 0002. Light hexagonal architecture

- Status: Accepted
- Date: 2026-11-27

## Context

The digest rules (quota, rotation, selection, streak) are the core of the product and must not regress. They must be testable without a database, HTTP or a clock.

## Options considered

1. Classic layers (controller, service, repository)
2. Light hexagonal architecture (ports and adapters)
3. Full hexagonal or clean architecture, with mappers and DTOs at every boundary

## Decision

Each module has four folders:

- `domain/`: pure rules, which import neither Express, Prisma nor Zod
- `application/`: use cases and ports (interfaces)
- `infrastructure/`: adapters (Prisma, RSS)
- `http/`: routes and controllers

Dependencies point inward. `createApp(deps)` receives its adapters, and `src/dependencies.ts` is the only composition root that knows Prisma.

## Consequences

- Domain rules are tested without test doubles, and use cases with in-memory fake repositories.
- A technical change (ORM, framework) does not touch business rules.
- More files than with plain layers.
- Every new dependency of a use case goes through a port.
