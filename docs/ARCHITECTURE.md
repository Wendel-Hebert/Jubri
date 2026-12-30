# Arquitetura

Como a JuBri é construída: as partes, o modelo de dados e os fluxos principais.

## Visão geral

```
Navegador (cliente / admin)
        |
   App Next.js na Vercel
   ├── (store)   páginas da loja, carrinho, checkout, meus pedidos
   ├── (admin)   dashboard, produtos, pedidos, clientes, notas fiscais
   └── api/      route handlers + webhooks
        |
   ┌────┼──────────────┬──────────────┬─────────────┬────────────┐
 Postgres   Mercado Pago   Melhor Envio   Focus NFe    Cloudinary / Resend
 (Prisma)   (pagamentos)   (envio)        (NF-e)       (imagens / e-mail)
```

Um único app Next.js. As rotas de admin são protegidas por um middleware que verifica o papel `ADMIN`. As Server Actions cuidam dos formulários; os route handlers cuidam dos webhooks.

## Estrutura de pastas

```
src/
  app/
    (store)/          início, explorar, produto/[slug], checkout (com ou sem conta), acompanhar (pedido por número e e-mail), conta (dados, pedidos, enderecos, configuracoes) (carrinho é um painel lateral)
    (admin)/admin/    vendas, produtos, pedidos (depois: clientes, cupons, configurações)
    api/
      webhooks/mercadopago/
      webhooks/melhorenvio/
      webhooks/nfe/
  components/         ui (shadcn), store, admin
  lib/                db, auth, payments, shipping, invoice, email
  mocks/              dados de exemplo, até o back existir
  stores/             estado no navegador (Zustand)
  server/             actions e services (regras de negócio, sem interface)
prisma/
  schema.prisma
  seed.ts
tests/
  unit/  e2e/
```

## Modelo de dados

Os nomes dos modelos e campos ficam em inglês, como no código.

| Modelo | Campos principais |
|---|---|
| User | name, email, passwordHash, cpf, phone, role (`CUSTOMER` / `ADMIN`) |
| Address | userId, cep, street, number, complement, district, city, state, lat, lng |
| Category | name, slug, parentId |
| Product | name, slug, description, categoryId, basePrice, active, images[] |
| ProductVariant | productId, size, color, sku, price, stock, weight, dimensions |
| Cart / CartItem | userId ou sessionId, variantId, quantity |
| Order | number, userId, status, subtotal, shippingCost, discount, total, addressSnapshot, createdAt |
| OrderItem | orderId, variantId, nameSnapshot, unitPrice, quantity |
| Payment | orderId, provider, method (`PIX` / `CARD` / `BOLETO`), installments, status, providerId |
| Shipment | orderId, carrier, service, labelUrl, trackingCode, status |
| Invoice | orderId, number, series, accessKey, pdfUrl, xmlUrl, status |
| Coupon | code, type (percentual / valor fixo), value, validUntil, usageLimit |
| OrderEvent | orderId, status, note, createdAt (linha do tempo mostrada ao cliente) |

Status do pedido: `PENDING_PAYMENT` → `PAID` → `INVOICED` → `SHIPPED` → `DELIVERED`, ou `CANCELED` / `REFUNDED`.

Os preços são guardados em centavos, como números inteiros. O schema começa com os modelos do catálogo; cada fase acrescenta os modelos de que precisa.

Os pedidos copiam nomes, preços e endereço no momento da compra (snapshots), para que edições posteriores nunca alterem pedidos antigos.

## Fluxos principais

### Checkout

1. O cliente enche o carrinho e informa o CEP. O ViaCEP preenche o endereço; o Melhor Envio devolve as opções de frete.
2. O cliente escolhe o frete e o pagamento. O cartão vira um token no navegador, pelo Mercado Pago Bricks; as parcelas aparecem com os totais.
3. O servidor cria o `Order` (`PENDING_PAYMENT`), reserva o estoque e envia o pagamento ao Mercado Pago.
4. O Pix mostra um QR code e o código copia e cola. O cartão retorna aprovado ou recusado na hora.
5. O webhook do Mercado Pago confirma o pagamento. O servidor verifica a assinatura, marca o pedido como `PAID` e envia um e-mail ao cliente.
6. Pedidos não pagos expiram depois de um tempo definido e liberam o estoque.

### Depois do pagamento (admin)

1. O admin vê o novo pedido no dashboard, com o endereço de entrega no mapa.
2. O admin clica em "Emitir nota": o servidor envia o pedido ao Focus NFe. O webhook salva o número da NF-e, o PDF (DANFE) e o XML. Status `INVOICED`.
3. O admin clica em "Gerar etiqueta": o Melhor Envio compra a etiqueta e devolve o código de rastreio. Status `SHIPPED`; o cliente recebe um e-mail.
4. As atualizações de rastreio vêm do Melhor Envio e aparecem na página do pedido do cliente.

## Segurança

1. Os dados do cartão nunca chegam ao nosso servidor (o Mercado Pago gera um token).
2. Todo webhook verifica a assinatura do serviço e é idempotente (receber o mesmo evento duas vezes não muda nada).
3. Preços e estoque são sempre recalculados no servidor, sem confiar no que vem do navegador.
4. As rotas de admin verificam o papel no middleware e de novo em cada server action.
5. Os segredos ficam só nas variáveis de ambiente da Vercel e no `.env.local`.
6. LGPD: página de política de privacidade, CPF e endereço usados só no pedido e na nota fiscal, e exclusão da conta a pedido do cliente.
