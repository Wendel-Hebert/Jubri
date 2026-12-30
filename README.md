# JuBri

Online store for JuBri, a gym and activewear brand. Storefront, checkout, order tracking and an admin panel.

| Doc | What it covers |
|---|---|
| [docs/PLAN.md](docs/PLAN.md) | Scope, phases and milestones |
| [docs/STACK.md](docs/STACK.md) | Chosen tools and why, with costs |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design, data model, flows |

## Status

Phase 0 (setup) in progress: the app runs locally with sample products. Not deployed yet. Phase 1 waits on the logo and brand palette.

## Run locally

Needs Node 24 and Docker Desktop.

```bash
npm install
cp .env.example .env.local
npm run db:up        # Postgres in Docker, port 5433
npm run db:migrate
npm run db:seed      # sample products
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run lint` / `npm run typecheck` | Static checks |
| `npm run format` | Format with Prettier |
| `npm test` | Unit tests |
| `npm run test:e2e` | Browser tests (needs the seeded database) |

## Rules

1. Secrets never go in git. Use `.env.local` (ignored) and the hosting provider's env settings.
2. Customer data (names, addresses, CPF) stays in the production database only.
3. Any paid service is agreed before signing up.
