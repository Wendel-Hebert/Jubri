"use client";

import { useState } from "react";

import { formatCents } from "@/lib/money";
import { cn } from "@/lib/utils";

type Week = { label: string; totalCents: number; orders: number };

/** Rounds the axis top up to a multiple of R$ 1.000. */
const axisTop = (weeks: Week[]) =>
  Math.max(1, Math.ceil(Math.max(...weeks.map((week) => week.totalCents)) / 100000)) * 100000;

const reais = (cents: number) => (cents / 100).toLocaleString("pt-BR");

export function WeeklySales({ weeks }: { weeks: Week[] }) {
  const [focused, setFocused] = useState<number | null>(null);
  const top = axisTop(weeks);
  const ticks = Array.from({ length: top / 100000 + 1 }, (_, i) => i * 100000).reverse();
  const current = weeks.length - 1;

  return (
    <section className="rounded-xl bg-white p-5">
      <h2 className="font-semibold">Total por semana, em reais</h2>
      <p className="text-muted-foreground text-sm">
        Semana identificada pela segunda-feira. A atual está em destaque.
      </p>

      <div className="mt-6 flex gap-3">
        <div className="text-muted-foreground flex h-52 flex-col justify-between text-right text-xs tabular-nums">
          {ticks.map((tick) => (
            <span key={tick} className="-my-2 leading-4">
              {reais(tick)}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          <div aria-hidden className="absolute inset-x-0 top-0 flex h-52 flex-col justify-between">
            {ticks.map((tick) => (
              <span key={tick} className="h-px bg-black/10" />
            ))}
          </div>
          <ul className="relative flex">
            {weeks.map((week, i) => (
              <li key={week.label} className="relative flex-1">
                <button
                  type="button"
                  aria-label={`Semana de ${week.label}: ${formatCents(week.totalCents)}, ${week.orders} pedidos`}
                  onPointerEnter={() => setFocused(i)}
                  onPointerLeave={() => setFocused(null)}
                  onFocus={() => setFocused(i)}
                  onBlur={() => setFocused(null)}
                  className="group flex h-52 w-full items-end justify-center"
                >
                  <span
                    className={cn(
                      "w-6 max-w-[70%] rounded-t-sm transition-colors",
                      i === current
                        ? "bg-foreground"
                        : "bg-sand-deep group-hover:bg-muted-foreground",
                    )}
                    style={{ height: `${(week.totalCents / top) * 100}%` }}
                  />
                </button>
                <span className="text-muted-foreground mt-2 block text-center text-xs tabular-nums">
                  {week.label}
                </span>
                {focused === i && (
                  <div
                    className={cn(
                      "bg-foreground pointer-events-none absolute z-10 rounded-lg px-3 py-2 text-sm whitespace-nowrap text-white",
                      i > weeks.length / 2 ? "right-1/2" : "left-1/2",
                    )}
                    style={{ bottom: `calc(${(week.totalCents / top) * 13}rem + 2rem)` }}
                  >
                    <strong className="font-semibold tabular-nums">
                      {formatCents(week.totalCents)}
                    </strong>
                    <span className="block text-white/80">{week.orders} pedidos</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <details className="mt-5 text-sm">
        <summary className="cursor-pointer underline underline-offset-4">Ver em tabela</summary>
        <table className="mt-3 w-full max-w-md text-left tabular-nums">
          <thead>
            <tr className="border-b">
              <th className="py-2 font-medium">Semana</th>
              <th className="py-2 text-right font-medium">Total</th>
              <th className="py-2 text-right font-medium">Pedidos</th>
            </tr>
          </thead>
          <tbody>
            {weeks.map((week) => (
              <tr key={week.label} className="border-b border-black/5">
                <td className="py-1.5">{week.label}</td>
                <td className="py-1.5 text-right">{formatCents(week.totalCents)}</td>
                <td className="py-1.5 text-right">{week.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
