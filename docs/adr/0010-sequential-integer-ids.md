# 0010. Sequential integer ids

- Status: Accepted
- Date: 2026-12-02

## Context

Every table needs a primary key. Ids appear in URLs and in logs.

## Options considered

1. Auto-increment `Int`
2. UUID v4 or v7

## Decision

Auto-increment `Int` ids.

## Consequences

- Readable while debugging, with compact indexes.
- Ids can be guessed: every route that takes an id checks that the resource belongs to the authenticated user (IDOR protection), covered by tests.
- Sequences are separate objects: a role needs `USAGE` on them to insert, and gaps after a `ROLLBACK` are normal.
