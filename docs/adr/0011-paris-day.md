# 0011. The digest day is computed in Europe/Paris by the application

- Status: Accepted
- Date: 2026-12-02

## Context

A digest belongs to a day, not to an instant. Schedulers run in UTC: 00:30 in Paris is still the day before in UTC. Only today's digest can be validated.

## Options considered

1. Compute the day in SQL
2. One time zone per user
3. A single `Europe/Paris` time zone, computed in the domain

## Decision

- `digests.date` is a `DATE` column; instants are `TIMESTAMPTZ(3)`.
- The `parisDay` domain rule computes the day and the weekday with `Intl.DateTimeFormat`, daylight saving changes included.
- The domain never reads `new Date()`: "now" is a parameter, provided by a `Clock` port in the application layer.

## Consequences

- Rules stay pure and are tested with fixed instants.
- Users outside France are not supported in the MVP.
- Supporting several time zones would need a `users.time_zone` column, a `localDay(instant, timeZone)` rule and a morning job that runs every hour.
