"use client";

import { Check } from "lucide-react";

import { formatCents } from "@/lib/money";
import { formatDate, ORDER_STEPS, orderTotal, STATUS_LABEL, type Order } from "@/lib/orders";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

import { ProductThumb } from "./product-thumb";

function Timeline({ order }: { order: Order }) {
  const current = ORDER_STEPS.indexOf(order.status);
  return (
    <ol className="grid gap-4 sm:grid-cols-4 sm:gap-0">
      {ORDER_STEPS.map((step, i) => {
        const done = i <= current;
        const date = order.history[step];
        return (
          <li
            key={step}
            aria-current={i === current ? "step" : undefined}
            className="relative flex gap-3 sm:block"
          >
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-3.5 right-1/2 hidden h-px w-full sm:right-[calc(100%-0.875rem)] sm:block",
                  done ? "bg-foreground" : "bg-black/20",
                )}
              />
            )}
            <span
              className={cn(
                "relative grid size-7 shrink-0 place-items-center rounded-full border",
                done ? "bg-foreground border-transparent text-white" : "border-black/25 bg-white",
              )}
            >
              {done && <Check className="size-3.5" strokeWidth={3} />}
            </span>
            <span className={cn("sm:mt-2 sm:block", !done && "text-muted-foreground")}>
              <span className="block text-sm font-medium">{STATUS_LABEL[step]}</span>
              {date && <span className="text-muted-foreground text-sm">{formatDate(date)}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function OrderCard({ order }: { order: Order }) {
  const products = useShop((shop) => shop.products);
  return (
    <article className="rounded-2xl border border-black/15 p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-medium">Pedido {order.number}</h2>
        <p className="tabular-nums">{formatCents(orderTotal(order))}</p>
      </div>
      <div className="mt-6">
        <Timeline order={order} />
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/10 pt-5">
        {order.items.map((item) => {
          const product = products.find(({ slug }) => slug === item.slug);
          return (
            <li
              key={`${item.slug}-${item.color}-${item.size}`}
              className="flex items-center gap-3 text-sm"
            >
              {product && <ProductThumb product={product} color={item.color} className="size-12" />}
              <span>
                {item.name}
                <span className="text-muted-foreground block">
                  {item.color}, {item.size}, {item.quantity} un.
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      {order.trackingCode && (
        <p className="mt-5 text-sm">
          Código de rastreio: <strong className="font-medium">{order.trackingCode}</strong>
        </p>
      )}
    </article>
  );
}
