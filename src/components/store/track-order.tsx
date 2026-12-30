"use client";

import { useState } from "react";

import { Field, formText, primaryButton } from "@/components/account/field";
import { normalizeEmail } from "@/lib/account";
import { useShop } from "@/stores/shop";

import { OrderCard } from "./order-card";

/** Order tracking for people who bought without an account. */
export function TrackOrder() {
  const orders = useShop((shop) => shop.orders);
  const [search, setSearch] = useState<{ number: number; email: string }>();
  const order =
    search &&
    orders.find(
      ({ number, buyer }) =>
        number === search.number && normalizeEmail(buyer.email) === search.email,
    );

  return (
    <div className="mx-auto min-h-[65svh] max-w-4xl px-4 pt-6 pb-24 sm:px-6">
      <h1 className="font-heading text-4xl sm:text-5xl">Acompanhar pedido</h1>
      <p className="mt-3">Use o número do pedido e o e-mail da compra.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setSearch({
            number: Number(formText(data, "number")),
            email: normalizeEmail(formText(data, "email")),
          });
        }}
        className="mt-6 grid items-end gap-4 sm:grid-cols-[10rem_1fr_auto]"
      >
        <Field
          label="Número do pedido"
          name="number"
          inputMode="numeric"
          pattern="\d+"
          title="Só números"
        />
        <Field label="E-mail" name="email" type="email" autoComplete="email" />
        <button type="submit" className={primaryButton}>
          Buscar pedido
        </button>
      </form>
      <div role="status" className="mt-8">
        {order && <OrderCard order={order} />}
        {search && !order && (
          <p>Nenhum pedido com esse número e e-mail. Confira os dois e tente de novo.</p>
        )}
      </div>
    </div>
  );
}
