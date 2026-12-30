# JuBri

Loja online da JuBri, marca de roupas fitness femininas. Vitrine, checkout, acompanhamento de pedidos e painel admin.

| Documento | O que traz |
|---|---|
| [docs/PLAN.md](docs/PLAN.md) | Escopo, fases e marcos |
| [docs/STACK.md](docs/STACK.md) | Ferramentas escolhidas, motivos e custos |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Desenho do sistema, modelo de dados e fluxos |

## Situação

Esboço do front em validação: loja e admin navegáveis, com dados de exemplo guardados no navegador. Ainda sem back, login ou pagamento. Não foi publicado.

## Como rodar no seu computador

Precisa do Node 24 e do Docker Desktop.

```bash
npm install
cp .env.example .env.local
npm run db:up        # Postgres no Docker, porta 5433
npm run db:migrate
npm run db:seed      # produtos de exemplo
npm run dev          # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run lint` / `npm run typecheck` | Verificações estáticas |
| `npm run format` | Formata o código com o Prettier |
| `npm test` | Testes unitários |
| `npm run test:e2e` | Testes no navegador (precisa do banco com os produtos de exemplo) |

## Regras

1. Segredos nunca vão para o git. Use o `.env.local` (ignorado) e as variáveis de ambiente da hospedagem.
2. Dados de clientes (nomes, endereços, CPF) ficam só no banco de produção.
3. Todo serviço pago é combinado antes da contratação.
