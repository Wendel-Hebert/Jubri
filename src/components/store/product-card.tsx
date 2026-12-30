import Link from "next/link";

import { totalStock, type Product } from "@/lib/catalog";
import { formatCents } from "@/lib/money";

import { ProductThumb } from "./product-thumb";

export function ProductCard({ product }: { product: Product }) {
  const soldOut = totalStock(product) === 0;
  return (
    <Link href={`/produto/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-xl">
        <ProductThumb
          product={product}
          className="aspect-[4/5] w-full rounded-none [&>svg]:transition-transform [&>svg]:duration-500 group-hover:[&>svg]:scale-105"
        />
        {(soldOut || product.isNew) && (
          <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-medium">
            {soldOut ? "Esgotado" : "Novo"}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="leading-snug underline-offset-4 group-hover:underline">{product.name}</h3>
        <span className="flex shrink-0 gap-1 pt-1.5">
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="size-2.5 rounded-full ring-1 ring-black/20"
              style={{ background: color.hex }}
            />
          ))}
        </span>
      </div>
      <p className="mt-0.5 font-medium tabular-nums">{formatCents(product.priceCents)}</p>
    </Link>
  );
}
