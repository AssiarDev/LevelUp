# 0009. Hosting on Render (API) and Neon (database)

- Status: Accepted, migrations part superseded by [0013](0013-ci-production-migrations.md)
- Date: 2026-12-03

## Context

The API had to be deployed for the 2026-12-04 deadline, at no cost. Usage is concentrated in a few minutes per day.

## Options considered

1. Azure App Service
2. Render for both the API and the database
3. Render for the API, Neon for the database

## Decision

- **API**: Render web service in Frankfurt, connected to GitHub, Auto-Deploy "After CI Checks Pass", health check on `/health`.
- **Database**: Neon PostgreSQL 17, also in Frankfurt.
- The API connects as `levelup_api` through the pooled host, with `sslmode=verify-full`.
- Migrations run from a local machine with `prisma migrate deploy` and the owner's direct URL, which is never configured on Render.

Render's own database was rejected: on the free plan, it is deleted after a month.

## Consequences

- Only code that passed CI is deployed, and only if it answers its health check.
- No Docker image to maintain for now.
- Free plans: Render sleeps after 15 minutes without traffic (about one minute to wake up), Neon suspends after 5 minutes. Before a demo, call `/health` then `/themes`.
- Two providers to manage. A production Dockerfile will be needed to run collection and composition as services.
