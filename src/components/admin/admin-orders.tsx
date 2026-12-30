"use client";

import { useState } from "react";

import { formatCents } from "@/lib/money";
import {
  formatDate,
  ORDER_STEPS,
  orderTotal,
  PAYMENT_METHODS,
  STATUS_LABEL,
  type OrderStatus,
} from "@/lib/orders";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

/** The button that moves an order out of each status. */
const NEXT_ACTION: Partial<Record<OrderStatus, string>> = {
  PAID: "Emitir nota",
  INVOICED: "Gerar etiqueta",
  SHIPPED: "Marcar como entregue",
};

export function AdminOrders() {
  const orders = useShop((shop) => shop.orders);
  const advanceOrder = useShop((shop) => shop.advanceOrder);
  const [status, setStatus] = useState<OrderStatus>();
  const shown = status ? orders.filter((order) => order.status === status) : orders;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Pedidos</h1>
      <p className="text-muted-foreground mt-1">
        No esboço, os botões só mudam o status. Nenhuma nota ou etiqueta é emitida.
      </p>

      <div role="group" aria-label="Filtrar por status" className="mt-5 flex flex-wrap gap-2">
        {[undefined, ...ORDER_STEPS].map((step) => (
          <button
            key={step ?? "todos"}
            type="button"
            aria-pressed={status === step}
            onClick={() => setStatus(step)}
            className={cn(
              "h-10 rounded-lg px-4 text-sm",
              status === step ? "bg-foreground text-white" : "bg-white hover:bg-white/60",
            )}
          >
            {step ? STATUS_LABEL[step] : "Todos"} (
            {step ? orders.filter((order) => order.status === step).length : orders.length})
          </button>
        ))}
      </div>

      {shown.length === 0 && <p className="mt-8">Nenhum pedido neste status.</p>}

      <ul className="mt-5 space-y-3">
        {shown.map((order) => {
          const action = NEXT_ACTION[order.status];
          return (
            <li key={order.number} className="rounded-xl bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold">
                  Pedido {order.number}
                  <span className="text-muted-foreground ml-3 font-normal">
                    {order.history.PAID && formatDate(order.history.PAID)}
                  </span>
                </h2>
                <span className="bg-muted rounded-lg px-3 py-1 text-sm">
                  {STATUS_LABEL[order.status]}
                </span>
              </div>
              <div className="mt-4 grid gap-5 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_auto]">
                <address className="not-italic">
                  <strong className="font-medium">{order.buyer.name}</strong>
                  <br />
                  {order.buyer.email}
                  <br />
                  CPF {order.buyer.cpf}
                  <br />
                  {order.buyer.street}
                  <br />
                  {order.buyer.city}, {order.buyer.state}, CEP {order.buyer.cep}
                </address>
                <ul>
                  {order.items.map((item) => (
                    <li key={`${item.slug}-${item.color}-${item.size}`}>
                      {item.quantity} × {item.name}, {item.color}, {item.size}
                    </li>
                  ))}
                  {order.trackingCode && <li className="mt-2">Rastreio: {order.trackingCode}</li>}
                </ul>
                <div className="flex flex-col gap-3 lg:items-end">
                  <p className="tabular-nums">
                    <strong className="text-base font-semibold">
                      {formatCents(orderTotal(order))}
                    </strong>
                    <span className="text-muted-foreground"> {PAYMENT_METHODS[order.payment]}</span>
                  </p>
                  {action && (
                    <button
                      type="button"
                      onClick={() => advanceOrder(order.number)}
                      className="bg-foreground h-10 self-start rounded-lg px-4 font-medium text-white hover:opacity-85 lg:self-end"
                    >
                      {action}
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
