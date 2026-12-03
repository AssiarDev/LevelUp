# LevelUp

REST API of Level Up, the daily tech watch app for junior developers.

Every day, the user receives a **digest**: a few contents (articles, videos, newsletters) about one engineering theme, picked from their rotation and sized to the time they spend on their watch. Contents are collected from a catalog of sources and are never suggested twice. The user validates their watch and follows their streak, to turn it into a habit.

## Requirements

- [mise](https://mise.jdx.dev/) (installs Node 24 and Cocogitto)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Getting started

1. `mise trust`, then `mise install`
2. `cp .env.example .env`, then replace every `change-me` with a password of your choice (`POSTGRES_PASSWORD` and the password in `MIGRATION_DATABASE_URL` must be the same)
3. `docker compose up -d`
4. `mise run hooks:install` (dependencies and git hooks)
5. `npx prisma migrate dev` (tables and database roles)
6. `npm run db:dev-roles` (gives the roles the passwords from `.env`)
7. `npm run dev`, then open [http://localhost:3000/health](http://localhost:3000/health)

## Database roles

Each program connects with its own PostgreSQL role, limited to the access it needs:

| Role                    | Used by            | Access                                                      |
| ----------------------- | ------------------ | ----------------------------------------------------------- |
| Owner (`POSTGRES_USER`) | Prisma migrations  | The whole database                                          |
| `levelup_api`           | API                | Accounts, rotations and digests; read access to the catalog |
| `levelup_collector`     | Content collection | Sources and contents; no access to accounts                 |
| `levelup_composer`      | Digest composition | User preferences and digests; no email or password          |

Migrations create the roles without a password. Everyone picks their own in their `.env`, which is never committed.

## Commands

| Command          | Effect                             |
| ---------------- | ---------------------------------- |
| `npm run dev`    | Starts the API in development mode |
| `npm test`       | Runs the tests                     |
| `npm run build`  | Compiles the project into `dist/`  |
| `npm start`      | Starts the compiled API            |
| `npm run format` | Formats the code                   |

To contribute, see [CONTRIBUTING.md](CONTRIBUTING.md).
