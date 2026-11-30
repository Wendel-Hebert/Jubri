# JuBri

Online store for JuBri, a gym and activewear brand. Storefront, checkout, order tracking and an admin panel.

| Doc | What it covers |
|---|---|
| [docs/PLAN.md](docs/PLAN.md) | Scope, phases and milestones |
| [docs/STACK.md](docs/STACK.md) | Chosen tools and why, with costs |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design, data model, flows |

## Status

Planning. No code yet. Waiting on the logo and brand palette.

## Rules

1. Secrets never go in git. Use `.env.local` (ignored) and the hosting provider's env settings.
2. Customer data (names, addresses, CPF) stays in the production database only.
3. Any paid service is agreed before signing up.
