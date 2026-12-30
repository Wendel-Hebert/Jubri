# Plano

Escopo e ordem de construção da loja JuBri. Cada fase termina com algo funcionando de ponta a ponta.

## Escopo

A loja vende **só moda fitness feminina**. Não existe separação por gênero: a navegação é por tipo de peça (blusas, shorts, calças e tops, do P ao GG). A loja não vende calçados.

| Entra | Não entra (por enquanto) |
|---|---|
| Catálogo com categorias, tamanhos e cores | Integração com marketplaces (Mercado Livre, Shopee) |
| Carrinho, cupom e cálculo de frete por CEP | Aplicativo de celular |
| Checkout com Pix, cartão parcelado e boleto | Programa de pontos |
| Conta do cliente e acompanhamento do pedido | Várias lojas ou vários vendedores |
| Admin: produtos, estoque, pedidos, clientes e cupons | |
| Endereços de entrega no mapa | |
| Emissão de NF-e após o pagamento | |
| Etiquetas de envio e códigos de rastreio | |
| E-mails do pedido | |

## Como estamos construindo

Primeiro o visual, depois o back. O front inteiro é montado com dados de exemplo guardados no navegador (`src/mocks` e `src/stores/shop.ts`). Depois de aprovado, cada parte passa a usar o banco e os serviços de verdade, e o deploy fica para o final. Por isso, as telas das fases 1 a 6 existem antes do back de cada uma.

## O que a loja precisa fornecer

| Item | Necessário até |
|---|---|
| Logo (SVG ou PNG em alta resolução) e cores da marca | Fase 1 |
| Fotos, nomes, preços, tamanhos e estoque dos produtos | Fase 2 |
| Conta no Mercado Pago (em nome do dono da loja) | Fase 4 |
| Conta no Melhor Envio e endereço de origem dos envios | Fase 4 |
| CNPJ, inscrição estadual, certificado digital A1 e regime tributário | Fase 6 |
| Escolha do domínio (por exemplo, jubri.com.br) | Fase 7 |
| Texto da política de trocas e devoluções | Fase 7 |

## Fases

### Fase 0: Configuração inicial
1. Next.js + TypeScript + Tailwind + shadcn/ui, ESLint e Prettier.
2. Prisma + Neon, primeiro schema e seed com produtos de exemplo.
3. Projeto na Vercel com deploys de preview.
4. CI: lint, checagem de tipos e testes unitários em todo pull request.

### Fase 1: Marca e design system
1. Extrair a paleta do logo e definir os tokens (cores, fontes, bordas arredondadas, sombras), com modo claro e escuro.
2. Componentes de base: cabeçalho, rodapé, botões, card de produto e carrinho lateral.
3. Layout da página inicial: banner principal, coleções em destaque e mais vendidos.

### Fase 2: Catálogo
1. Listagem de categorias e produtos com filtros (tamanho, cor, preço) e ordenação.
2. Página do produto: galeria, seletor de tamanho e cor, guia de medidas e situação do estoque.
3. Busca.

### Fase 3: Contas e carrinho
1. Cadastro, login (e-mail e Google) e recuperação de senha.
2. Papéis `CUSTOMER` e `ADMIN`; rotas de admin protegidas.
3. Carrinho que funciona sem login e é unificado quando o cliente entra na conta. Cupons.
4. Endereços salvos, com ViaCEP.

### Fase 4: Checkout e pagamento
1. Cálculo de frete por CEP (Melhor Envio).
2. Mercado Pago: Pix, cartão parcelado e boleto.
3. Webhook de pagamento, status do pedido, reserva e liberação de estoque.
4. E-mail de confirmação.
5. Teste do checkout completo com Playwright no sandbox do Mercado Pago.

### Fase 5: Painel admin
1. Dashboard: vendas de hoje e do mês, pedidos a enviar e estoque baixo.
2. Produtos: criar, editar, enviar imagens, variações e estoque.
3. Pedidos: lista, filtros, detalhes, linha do tempo de status e mapa de entregas.
4. Clientes e cupons.

### Fase 6: Nota fiscal e envio
1. Emissão de NF-e pela página do pedido (Focus NFe ou NFe.io, primeiro em homologação).
2. Compra da etiqueta e código de rastreio (Melhor Envio).
3. Página do pedido para o cliente, com linha do tempo do rastreio; e-mails de status.

### Fase 7: Lançamento
1. Domínio, SEO (metadados, sitemap, Open Graph) e analytics.
2. Política de privacidade, termos de uso e política de trocas (LGPD).
3. Trocar os serviços de pagamento, envio e nota fiscal de sandbox para produção.
4. Uma compra de teste real, com reembolso.

## Marcos

| Marco | Fases | Resultado |
|---|---|---|
| M1: Vitrine | 0, 1, 2 | Catálogo bonito no ar, ainda sem vendas |
| M2: Primeira venda | 3, 4 | Clientes conseguem comprar e pagar |
| M3: Operação | 5, 6 | O admin cuida de pedidos, notas fiscais e envios |
| M4: Lançamento | 7 | No ar, no domínio da loja |
