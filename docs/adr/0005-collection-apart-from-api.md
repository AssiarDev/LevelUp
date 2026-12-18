# 0005. Content collection runs apart from the API

- Status: Accepted, not implemented yet
- Date: 2026-11-27

## Context

RSS feeds can be slow, down or malformed. Users must always be able to read their digest, even when a source fails.

## Options considered

1. Collect inside the API process, on a timer or on request
2. A separate entry point that reuses the same modules

## Decision

Collection is a separate program, with its own entry point and its own database role (`levelup_collector`). It reuses the Sources module through its ports.

## Consequences

- A slow or failing collection affects neither the availability nor the response times of the API.
- Two entry points to deploy and monitor.
- A scheduler is needed. That choice is still open and will get its own ADR (LU-52).
