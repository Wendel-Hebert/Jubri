import type { AddressData } from "./account";
import type { CartItem } from "./stock";

export const ORDER_STEPS = ["PAID", "INVOICED", "SHIPPED", "DELIVERED"] as const;

export type OrderStatus = (typeof ORDER_STEPS)[number];

export const STATUS_LABEL: Record<OrderStatus, string> = {
  PAID: "Pagamento aprovado",
  INVOICED: "Nota fiscal emitida",
  SHIPPED: "Enviado",
  DELIVERED: "Entregue",
};

export const PAYMENT_METHODS = {
  pix: "Pix",
  cartao: "Cartão de crédito",
  boleto: "Boleto",
} as const;

export type PaymentMethod = keyof typeof PAYMENT_METHODS;

export type Buyer = AddressData & { name: string; email: string; cpf: string };

/** Name and price are copied, so later product edits never change the order. */
export type OrderItem = CartItem & { name: string; unitPriceCents: number };

export type Order = {
  number: number;
  /** Null when the customer bought without an account. */
  accountId: string | null;
  status: OrderStatus;
  buyer: Buyer;
  items: OrderItem[];
  shippingCents: number;
  payment: PaymentMethod;
  trackingCode?: string;
  /** When each step happened (ISO dates). */
  history: Partial<Record<OrderStatus, string>>;
};

export const itemsTotal = (items: Pick<OrderItem, "unitPriceCents" | "quantity">[]) =>
  items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);

export const orderTotal = (order: Order) => itemsTotal(order.items) + order.shippingCents;

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
