"use client";

import Link from "next/link";

import { ProductThumb } from "@/components/store/product-thumb";
import { stockKey } from "@/lib/catalog";
import { formatCents } from "@/lib/money";
import { orderTotal } from "@/lib/orders";
import { CURRENT_WEEK_LABEL, PAST_WEEKS } from "@/mocks/sales";
import { useShop } from "@/stores/shop";

import { WeeklySales } from "./weekly-sales";

const LOW_STOCK = 3;

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-xl bg-white p-5">
      <p className="text-sm">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">{value}</p>
      <p className="text-muted-foreground mt-1 text-sm">{note}</p>
    </div>
  );
}

function change(now: number, before: number) {
  const percent = Math.round(((now - before) / before) * 100);
  if (percent === 0) return "Igual à semana passada";
  return `${Math.abs(percent)}% ${percent > 0 ? "acima" : "abaixo"} da semana passada`;
}

export function Dashboard() {
  const { products, orders } = useShop();

  // The sketch counts every order in the list as part of the current week.
  const totalCents = orders.reduce((sum, order) => sum + orderTotal(order), 0);
  const weeks = [...PAST_WEEKS, { label: CURRENT_WEEK_LABEL, totalCents, orders: orders.length }];
  const last = PAST_WEEKS[PAST_WEEKS.length - 1];
  const toShip = orders.filter(({ status }) => status === "PAID" || status === "INVOICED").length;

  const best = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const lowStock = products
    .filter((product) => product.active)
    .flatMap((product) =>
      product.colors.flatMap((color) =>
        product.sizes.map((size) => ({
          product,
          color: color.name,
          size,
          units: product.stock[stockKey(color.name, size)] ?? 0,
        })),
      ),
    )
    .filter(({ units }) => units <= LOW_STOCK)
    .sort((a, b) => a.units - b.units);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Vendas da semana</h1>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="Total vendido"
          value={formatCents(totalCents)}
          note={change(totalCents, last.totalCents)}
        />
        <Stat
          label="Pedidos"
          value={String(orders.length)}
          note={change(orders.length, last.orders)}
        />
        <Stat
          label="Valor médio"
          value={formatCents(orders.length ? totalCents / orders.length : 0)}
          note="Por pedido, com frete"
        />
        <Stat label="A enviar" value={String(toShip)} note="Pagos, ainda na loja" />
      </div>

      <WeeklySales weeks={weeks} />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl bg-white p-5">
          <h2 className="font-semibold">Mais vendidos</h2>
          <ol className="mt-3 divide-y divide-black/10">
            {best.map((product) => (
              <li key={product.slug} className="flex items-center gap-3 py-2.5">
                <ProductThumb product={product} className="size-10" />
                <span className="flex-1">{product.name}</span>
                <span className="tabular-nums">{product.sold} un.</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-xl bg-white p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-semibold">Estoque baixo</h2>
            <Link href="/admin/produtos" className="text-sm underline underline-offset-4">
              Repor em Produtos
            </Link>
          </div>
          <ul className="mt-3 max-h-72 divide-y divide-black/10 overflow-y-auto pr-2">
            {lowStock.map(({ product, color, size, units }) => (
              <li
                key={`${product.slug}-${color}-${size}`}
                className="flex justify-between gap-3 py-2.5"
              >
                <span>
                  {product.name}, {color}, {size}
                </span>
                <span className={units === 0 ? "font-semibold" : "tabular-nums"}>
                  {units === 0 ? "Esgotado" : `${units} un.`}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
