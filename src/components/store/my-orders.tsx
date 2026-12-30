"use client";

import Link from "next/link";

import { useShop } from "@/stores/shop";

import { OrderCard } from "./order-card";

export function MyOrders() {
  const allOrders = useShop((shop) => shop.orders);
  const sessionId = useShop((shop) => shop.sessionId);
  const orders = allOrders.filter((order) => order.accountId === sessionId);

  return (
    <div>
      <h1 className="font-heading text-3xl sm:text-4xl">Meus pedidos</h1>
      {orders.length === 0 && (
        <p className="mt-4">
          Você ainda não fez nenhum pedido.{" "}
          <Link href="/explorar" className="underline underline-offset-4">
            Explorar produtos
          </Link>
        </p>
      )}
      <ul className="mt-6 space-y-6">
        {orders.map((order) => (
          <li key={order.number}>
            <OrderCard order={order} />
          </li>
        ))}
      </ul>
    </div>
  );
}
