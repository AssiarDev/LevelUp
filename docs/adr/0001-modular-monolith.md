# 0001. Modular monolith with three modules

- Status: Accepted
- Date: 2026-11-27 (modules split on 2026-12-06)

## Context

Level Up has a single business domain, a low load at launch, one developer, and a product expected to evolve. Collection, composition and the API have different jobs but share the same data.

## Options considered

1. Microservices, one per job
2. A monolith without internal boundaries
3. A modular monolith

## Decision

A modular monolith, with three modules under `src/modules/`:

- **Comptes**: signup, login, onboarding and settings (US01, US02, US03, US07)
- **Sources**: catalog and collection (US08, US09)
- **Digest**: composition, the day's digest, validation and streak (US04, US05, US06)

## Consequences

- One deployment to run and monitor, with no network calls between modules.
- A module can be extracted later if its load requires it, since the boundaries already exist.
- All modules scale together.
- Until Comptes exists, themes and rotation live in `digest`; they move when Comptes is created.
