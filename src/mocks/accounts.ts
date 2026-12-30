import type { Account } from "@/lib/account";

// Made-up customer, so the profile can be seen with content.
export const DEMO_ACCOUNT: Account = {
  id: "exemplo",
  name: "Cliente Exemplo",
  email: "cliente@example.com",
  phone: "(00) 00000-0000",
  cpf: "000.000.000-00",
  addresses: [
    {
      id: "casa",
      label: "Casa",
      street: "Travessa Modelo, 8",
      city: "Recife",
      state: "PE",
      cep: "00000-003",
    },
    {
      id: "trabalho",
      label: "Trabalho",
      street: "Avenida Teste, 500, sala 3",
      city: "Recife",
      state: "PE",
      cep: "00000-005",
    },
  ],
  notifyOrders: true,
  notifyOffers: false,
};
