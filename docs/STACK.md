# Stack

Tools chosen for JuBri, why, and what they cost. Goal: one codebase, one deploy, low monthly cost for a small store.

## Core

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) + TypeScript | Storefront, admin and API in one app. Server components give fast pages and good SEO. |
| Styling | Tailwind CSS v4 + shadcn/ui | Modern look fast; brand palette goes in design tokens. |
| Animation | Framer Motion | Smooth product cards, cart drawer, page transitions. |
| Database | PostgreSQL (Neon) | Relational fits orders, stock and payments. Free tier to start. Local development uses Docker instead. |
| ORM | Prisma 7 | Typed queries, migrations, seed data. Pinned to 7.10.1: Prisma 8 is a rewrite and `@prisma/client` has no 8.x release yet. |
| Auth | Auth.js (NextAuth v5) | Email + password and Google sign-in. Roles: `CUSTOMER`, `ADMIN`. |
| Validation | Zod | One schema for forms and API input. |
| Forms | React Hook Form | Checkout and admin forms. |
| Client state | Zustand | Cart (persisted in localStorage, synced to the database on login). |
| Images | Cloudinary | Upload from admin, automatic resize and WebP. |
| Email | Resend + React Email | Order confirmation, status updates, password reset. |
| Hosting | Vercel | Zero config for Next.js, preview deploy per branch. |
| Tests | Vitest (unit) + Playwright (checkout end to end) | Checkout and webhooks must not break. |

## Brazil-specific services

| Need | Choice | Notes |
|---|---|---|
| Payments | Mercado Pago (Checkout Transparente / Payment Bricks) | Pix, credit card with installments ("parcelamento"), boleto. Card data never touches our server (tokenized by MP). Webhooks confirm payment. |
| Shipping quote, labels, tracking | Melhor Envio API | Quotes Correios, Jadlog and others by CEP; buys labels; returns tracking codes. |
| Address lookup | ViaCEP | Free. Fills street, city and state from the CEP. |
| Invoice (NF-e) | Focus NFe or NFe.io | Issues NF-e after payment is approved. Needs the store's CNPJ, digital certificate (A1) and state registration. |
| Maps (admin delivery view) | Leaflet + OpenStreetMap | Free. Shows delivery addresses on a map in the admin. |

## Costs (to confirm before signing up)

Prices change. Check each provider's page before committing.

| Service | Model |
|---|---|
| Vercel | Free (Hobby) to start. Pro plan if the store needs commercial use terms. |
| Neon | Free tier, paid when data grows. |
| Cloudinary | Free tier covers a small catalog. |
| Resend | Free tier covers early order volume. |
| Mercado Pago | No monthly fee. Percentage per sale, varies by method (Pix lower, card higher, installments cost more). |
| Melhor Envio | No monthly fee. Pays the shipping label price. |
| Focus NFe / NFe.io | Monthly plan or per invoice. |
| Domain (jubri.com.br) | Yearly fee at Registro.br. |

## Not chosen, and why

| Option | Reason |
|---|---|
| Shopify / Nuvemshop | Faster, but monthly fee and less custom. Fine fallback if the custom build stalls. |
| Medusa.js | Powerful, but a second server to host and learn. Overkill for one small store. |
| Stripe | Weaker for Pix and Brazilian installments than Mercado Pago. |
