# Architecture

How JuBri is built: the parts, the data model and the main flows.

## Overview

```
Browser (customer / admin)
        |
   Next.js app on Vercel
   ├── (store)   storefront pages, cart, checkout, my orders
   ├── (admin)   dashboard, products, orders, customers, invoices
   └── api/      route handlers + webhooks
        |
   ┌────┼──────────────┬──────────────┬─────────────┬────────────┐
 Postgres   Mercado Pago   Melhor Envio   Focus NFe    Cloudinary / Resend
 (Prisma)   (payments)     (shipping)     (NF-e)       (images / email)
```

One Next.js app. Admin routes are protected by middleware that checks the `ADMIN` role. Server Actions handle forms; route handlers handle webhooks.

## Folder layout

```
src/
  app/
    (store)/          home, catalog, product/[slug], cart, checkout, account, orders/[id]
    (admin)/admin/    dashboard, products, orders, customers, coupons, settings
    api/
      webhooks/mercadopago/
      webhooks/melhorenvio/
      webhooks/nfe/
  components/         ui (shadcn), store, admin
  lib/                db, auth, payments, shipping, invoice, email
  server/             actions and services (business logic, no UI)
prisma/
  schema.prisma
  seed.ts
tests/
  unit/  e2e/
```

## Data model

| Model | Key fields |
|---|---|
| User | name, email, passwordHash, cpf, phone, role (`CUSTOMER` / `ADMIN`) |
| Address | userId, cep, street, number, complement, district, city, state, lat, lng |
| Category | name, slug, parentId |
| Product | name, slug, description, categoryId, basePrice, active, images[] |
| ProductVariant | productId, size, color, sku, price, stock, weight, dimensions |
| Cart / CartItem | userId or sessionId, variantId, quantity |
| Order | number, userId, status, subtotal, shippingCost, discount, total, addressSnapshot, createdAt |
| OrderItem | orderId, variantId, nameSnapshot, unitPrice, quantity |
| Payment | orderId, provider, method (`PIX` / `CARD` / `BOLETO`), installments, status, providerId |
| Shipment | orderId, carrier, service, labelUrl, trackingCode, status |
| Invoice | orderId, number, series, accessKey, pdfUrl, xmlUrl, status |
| Coupon | code, type (percent / fixed), value, validUntil, usageLimit |
| OrderEvent | orderId, status, note, createdAt (timeline shown to customer) |

Order status: `PENDING_PAYMENT` → `PAID` → `INVOICED` → `SHIPPED` → `DELIVERED`, or `CANCELED` / `REFUNDED`.

Prices are stored as integer cents. The schema starts with the catalog models; each phase adds the models it needs.

Orders copy names, prices and the address at purchase time (snapshots), so later edits never change old orders.

## Main flows

### Checkout

1. Customer fills the cart and enters a CEP. ViaCEP fills the address; Melhor Envio returns shipping options.
2. Customer picks shipping and payment. Card is tokenized in the browser by Mercado Pago Bricks; installments are shown with their totals.
3. Server creates the `Order` (`PENDING_PAYMENT`), reserves stock, and sends the payment to Mercado Pago.
4. Pix shows a QR code and copy-paste code. Card returns approved or rejected right away.
5. Mercado Pago webhook confirms the payment. The server checks the signature, then marks the order `PAID` and emails the customer.
6. Unpaid orders expire after a set time and release stock.

### After payment (admin)

1. Admin sees the new order on the dashboard, with the delivery address on a map.
2. Admin clicks "Emitir nota": the server sends the order to Focus NFe. Webhook stores the NF-e number, PDF (DANFE) and XML. Status `INVOICED`.
3. Admin clicks "Gerar etiqueta": Melhor Envio buys the label and returns the tracking code. Status `SHIPPED`; customer is emailed.
4. Tracking updates come from Melhor Envio and appear on the customer's order page.

## Security

1. Card data never reaches our server (Mercado Pago tokenization).
2. Every webhook checks the provider signature and is idempotent (same event twice changes nothing).
3. Prices and stock are always recalculated on the server, never trusted from the browser.
4. Admin routes check the role in middleware and again in each server action.
5. Secrets live in Vercel env settings and `.env.local` only.
6. LGPD: privacy policy page, CPF and address used only for the order and the invoice, account deletion on request.
