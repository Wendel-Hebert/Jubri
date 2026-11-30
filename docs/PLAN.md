# Plan

Scope and build order for the JuBri store. Each phase ends with something that works end to end.

## Scope

| In | Out (for now) |
|---|---|
| Catalog with categories, sizes and colors | Marketplace integrations (Mercado Livre, Shopee) |
| Cart, coupon, shipping quote by CEP | Mobile app |
| Checkout with Pix, card with installments, boleto | Loyalty points |
| Customer account and order tracking | Multi-store or multi-seller |
| Admin: products, stock, orders, customers, coupons | |
| Delivery addresses on a map | |
| NF-e issue after payment | |
| Shipping labels and tracking codes | |
| Order emails | |

## Inputs needed from the store

| Item | Needed by |
|---|---|
| Logo (SVG or high-res PNG) and brand colors | Phase 1 |
| Product photos, names, prices, sizes, stock | Phase 2 |
| Mercado Pago account (store owner's) | Phase 4 |
| Melhor Envio account and the shipping origin address | Phase 4 |
| CNPJ, state registration, A1 digital certificate, tax regime | Phase 6 |
| Domain choice (for example jubri.com.br) | Phase 7 |
| Exchange and return policy text | Phase 7 |

## Phases

### Phase 0: Setup
1. Next.js + TypeScript + Tailwind + shadcn/ui, ESLint, Prettier.
2. Prisma + Neon, first schema and seed with sample products.
3. Vercel project with preview deploys.
4. CI: lint, typecheck, unit tests on every pull request.

### Phase 1: Brand and design system
1. Extract the palette from the logo; define tokens (colors, fonts, radius, shadows) with light and dark mode.
2. Base components: header, footer, buttons, product card, cart drawer.
3. Home page layout: hero, featured collections, best sellers.

### Phase 2: Catalog
1. Category and product listing with filters (size, color, price) and sort.
2. Product page: gallery, size and color picker, size guide, stock status.
3. Search.

### Phase 3: Accounts and cart
1. Sign up, sign in (email and Google), password reset.
2. Roles `CUSTOMER` and `ADMIN`; protected admin routes.
3. Cart that works logged out and merges on login. Coupons.
4. Saved addresses with ViaCEP.

### Phase 4: Checkout and payment
1. Shipping quote by CEP (Melhor Envio).
2. Mercado Pago: Pix, card with installments, boleto.
3. Payment webhook, order status, stock reserve and release.
4. Confirmation email.
5. Playwright test of the full checkout in Mercado Pago sandbox.

### Phase 5: Admin panel
1. Dashboard: sales today and this month, orders to ship, low stock.
2. Products: create, edit, image upload, variants and stock.
3. Orders: list, filters, detail, status timeline, delivery map.
4. Customers and coupons.

### Phase 6: Invoice and shipping
1. NF-e issue from the order page (Focus NFe or NFe.io, homologation first).
2. Label purchase and tracking code (Melhor Envio).
3. Customer order page with tracking timeline; status emails.

### Phase 7: Launch
1. Domain, SEO (metadata, sitemap, Open Graph), analytics.
2. Privacy policy, terms, exchange policy (LGPD).
3. Switch payment, shipping and invoice providers from sandbox to production.
4. One real test purchase, refunded.

## Milestones

| Milestone | Phases | Result |
|---|---|---|
| M1: Showcase | 0, 1, 2 | Beautiful catalog online, no sales yet |
| M2: First sale | 3, 4 | Customers can buy and pay |
| M3: Operations | 5, 6 | Admin runs orders, invoices and shipping |
| M4: Launch | 7 | Live on the store's domain |
