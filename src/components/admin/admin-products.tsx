"use client";

import { useState } from "react";

import { ProductThumb } from "@/components/store/product-thumb";
import { PRODUCT_TYPES, stockKey, totalStock, type Product } from "@/lib/catalog";
import { formatCents } from "@/lib/money";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

import { ProductForm } from "./product-form";

function StockTable({ product }: { product: Product }) {
  const setStock = useShop((shop) => shop.setStock);
  return (
    <div className="overflow-x-auto">
      <table className="text-sm">
        <thead>
          <tr>
            <th className="py-2 pr-6 text-left font-medium">Cor</th>
            {product.sizes.map((size) => (
              <th key={size} className="px-1 py-2 font-medium">
                {size}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {product.colors.map(({ name }) => (
            <tr key={name}>
              <td className="py-1 pr-6">{name}</td>
              {product.sizes.map((size) => {
                const key = stockKey(name, size);
                return (
                  <td key={size} className="p-1">
                    <input
                      type="number"
                      min={0}
                      step={1}
                      inputMode="numeric"
                      aria-label={`Estoque de ${product.name}, ${name}, ${size}`}
                      value={product.stock[key] ?? 0}
                      onChange={(event) =>
                        setStock(product.slug, key, Math.max(0, Math.trunc(+event.target.value)))
                      }
                      className="h-10 w-16 rounded-lg border border-black/25 bg-white text-center tabular-nums"
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminProducts() {
  const products = useShop((shop) => shop.products);
  const setActive = useShop((shop) => shop.setActive);
  const [adding, setAdding] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Produtos</h1>
        {!adding && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="bg-foreground h-11 rounded-lg px-5 font-medium text-white hover:opacity-85"
          >
            Adicionar produto
          </button>
        )}
      </div>

      {adding && <ProductForm onClose={() => setAdding(false)} />}

      <ul className="mt-6 space-y-2">
        {products.map((product) => {
          const units = totalStock(product);
          return (
            <li key={product.slug} className="rounded-xl bg-white p-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <ProductThumb
                  product={product}
                  className={cn("size-14", !product.active && "opacity-40")}
                />
                <div className="min-w-44 flex-1">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-muted-foreground text-sm">
                    {PRODUCT_TYPES[product.type]}, {product.line}
                  </p>
                </div>
                <p className="w-24 tabular-nums">{formatCents(product.priceCents)}</p>
                <p className={cn("w-32 tabular-nums", units === 0 && "font-semibold")}>
                  {units === 0 ? "Esgotado" : `${units} em estoque`}
                </p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={product.active}
                  aria-label={`${product.name} à venda no site`}
                  onClick={() => setActive(product.slug, !product.active)}
                  className="group flex min-h-11 w-32 items-center gap-2.5 text-sm"
                >
                  <span className="group-aria-checked:bg-foreground bg-sand-deep flex h-6 w-10 rounded-full p-0.5 transition-colors">
                    <span className="size-5 rounded-full bg-white transition-transform group-aria-checked:translate-x-4" />
                  </span>
                  {product.active ? "No ar" : "Fora do ar"}
                </button>
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer py-1 text-sm underline underline-offset-4">
                  Estoque por cor e tamanho
                </summary>
                <StockTable product={product} />
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
