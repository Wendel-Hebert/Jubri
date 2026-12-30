"use client";

import Link from "next/link";

import { useShop } from "@/stores/shop";

import { ProductCard } from "./product-card";

export function BestSellers() {
  const products = useShop((shop) => shop.products);
  const top = products
    .filter((product) => product.active)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-heading text-3xl sm:text-5xl">Mais comprados</h2>
        <Link href="/explorar?ordem=mais-comprados" className="underline underline-offset-4">
          Ver todos
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
        {top.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
