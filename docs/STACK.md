# Stack

Ferramentas escolhidas para a JuBri, o motivo de cada uma e quanto custam. Objetivo: um só código, um só deploy e custo mensal baixo para uma loja pequena.

## Base

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | Next.js 16 (App Router) + TypeScript | Vitrine, admin e API em um só app. Os server components deixam as páginas rápidas e ajudam no SEO. |
| Estilo | Tailwind CSS v4 + shadcn/ui | Visual moderno com rapidez; a paleta da marca fica nos design tokens. |
| Paleta | Preto `#000000`, branco `#FFFFFF`, bege `#DDD0C8`, cinza `#756C68` (também é o fundo das fotos dos manequins) | Tokens em `globals.css`. Um bege mais claro e um mais escuro servem de apoio (fundos e bordas). |
| Animação | CSS + Web Animations API | Abertura com a logo, vidro líquido e transições. Dispensa biblioteca. |
| Fontes | Playfair Display (títulos) + Geist (textos) | A Playfair tem o mesmo contraste fino e grosso do nome na logo e é gratuita. |
| Banco de dados | PostgreSQL (Neon) | O modelo relacional combina com pedidos, estoque e pagamentos. Plano grátis para começar. No desenvolvimento local, usamos Docker. |
| ORM | Prisma 7 | Consultas tipadas, migrations e dados de seed. Fixado na 7.10.1: o Prisma 8 foi reescrito e o `@prisma/client` ainda não tem versão 8.x. |
| Autenticação | Auth.js (NextAuth v5) | Login com e-mail e senha e com Google. Papéis: `CUSTOMER`, `ADMIN`. |
| Validação | Zod | Um só schema para os formulários e para as entradas da API. |
| Formulários | React Hook Form | Formulários do checkout e do admin. |
| Estado no cliente | Zustand | Carrinho (salvo no localStorage e sincronizado com o banco no login). |
| Imagens | Cloudinary | Envio pelo admin, redimensionamento automático e WebP. |
| E-mail | Resend + React Email | Confirmação do pedido, atualizações de status e recuperação de senha. |
| Hospedagem | Vercel | Não exige configuração para Next.js e cria um deploy de preview por branch. |
| Testes | Vitest (unitários) + Playwright (checkout de ponta a ponta) | O checkout e os webhooks não podem quebrar. |

## Serviços específicos do Brasil

| Necessidade | Escolha | Observações |
|---|---|---|
| Pagamentos | Mercado Pago (Checkout Transparente / Payment Bricks) | Pix, cartão de crédito parcelado e boleto. Os dados do cartão nunca passam pelo nosso servidor (o Mercado Pago gera um token). Webhooks confirmam o pagamento. |
| Cálculo de frete, etiquetas e rastreio | API do Melhor Envio | Cota Correios, Jadlog e outras por CEP; compra etiquetas; devolve os códigos de rastreio. |
| Busca de endereço | ViaCEP | Grátis. Preenche rua, cidade e estado a partir do CEP. |
| Nota fiscal (NF-e) | Focus NFe ou NFe.io | Emite a NF-e depois que o pagamento é aprovado. Precisa do CNPJ, do certificado digital (A1) e da inscrição estadual da loja. |
| Mapas (entregas no admin) | Leaflet + OpenStreetMap | Grátis. Mostra os endereços de entrega em um mapa no admin. |

## Custos (confirmar antes de contratar)

Os preços mudam. Confira a página de cada serviço antes de decidir.

| Serviço | Modelo de cobrança |
|---|---|
| Vercel | Grátis (Hobby) para começar. Plano Pro se a loja precisar dos termos de uso comercial. |
| Neon | Plano grátis; pago quando os dados crescerem. |
| Cloudinary | O plano grátis cobre um catálogo pequeno. |
| Resend | O plano grátis cobre o volume inicial de pedidos. |
| Mercado Pago | Sem mensalidade. Percentual por venda, que varia conforme o meio de pagamento (Pix menor, cartão maior, parcelado custa mais). |
| Melhor Envio | Sem mensalidade. Paga-se o valor da etiqueta de envio. |
| Focus NFe / NFe.io | Plano mensal ou cobrança por nota. |
| Domínio (jubri.com.br) | Taxa anual no Registro.br. |

## O que não foi escolhido, e por quê

| Opção | Motivo |
|---|---|
| Shopify / Nuvemshop | Mais rápido, mas tem mensalidade e é menos personalizável. Boa alternativa se o desenvolvimento próprio travar. |
| Medusa.js | Poderoso, mas é um segundo servidor para hospedar e aprender. Exagero para uma loja pequena. |
| Stripe | Mais fraco que o Mercado Pago em Pix e no parcelamento brasileiro. |
