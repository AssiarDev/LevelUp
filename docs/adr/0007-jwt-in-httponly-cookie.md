# 0007. Authentication with a JWT in an httpOnly cookie

- Status: Accepted, not implemented yet
- Date: 2026-12-02 (protected routes decided on 2026-12-04)

## Context

The client is a PWA; mobile apps are out of scope. The session must survive between two openings of the app. The MVP scope excludes refresh tokens. Onboarding happens after signup.

## Options considered

1. Server-side sessions stored in the database
2. A JWT in `localStorage`, sent as a Bearer header
3. A JWT in an `HttpOnly; Secure; SameSite=Lax` cookie

## Decision

- A signed JWT in an `HttpOnly; Secure; SameSite=Lax` cookie, without a refresh token.
- The `Origin` header is checked on state-changing requests, against CSRF.
- Passwords are hashed with argon2id (`@node-rs/argon2`, prebuilt for Windows ARM64) and never returned by the API (Prisma `omit`).
- Every route except signup and login requires authentication, `GET /themes` included.
- The future front will call the API through a Netlify `/api` proxy, so the cookie stays first-party.

## Consequences

- The token cannot be read by an injected script (XSS).
- No session table and no session lookup per request.
- A token cannot be revoked before it expires: its lifetime must be chosen with care.
- The front and the API must share a site, through the proxy.
- `GET /themes` becomes protected: a breaking change for any anonymous client.
