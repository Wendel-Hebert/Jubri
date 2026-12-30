export type AddressData = { street: string; city: string; state: string; cep: string };

export type Address = AddressData & { id: string; label: string };

export type Account = {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** Needed to issue the invoice (NF-e). */
  cpf: string;
  /** The first one is the default for new orders. */
  addresses: Address[];
  notifyOrders: boolean;
  notifyOffers: boolean;
};

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export const firstName = (name: string) => name.trim().split(/\s+/)[0];
