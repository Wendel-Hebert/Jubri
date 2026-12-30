"use client";

import Link from "next/link";
import { useState } from "react";

import { PRODUCT_TYPES, stockKey } from "@/lib/catalog";
import { formatCents } from "@/lib/money";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

import { ProductCard } from "./product-card";
import { ProductThumb } from "./product-thumb";
import { Quantity } from "./quantity";

const LOW_STOCK = 3;

export function ProductView({ slug }: { slug: string }) {
  const products = useShop((shop) => shop.products);
  const addToCart = useShop((shop) => shop.addToCart);
  const product = products.find((candidate) => candidate.slug === slug);

  const [color, setColor] = useState<string>();
  const [size, setSize] = useState<string>();
  const [quantity, setQuantity] = useState(1);

  if (!product?.active) {
    return (
      <div className="mx-auto min-h-[60svh] max-w-7xl px-6 py-16">
        <h1 className="font-heading text-4xl">Este produto não está à venda.</h1>
        <Link href="/explorar" className="mt-4 inline-block underline underline-offset-4">
          Ver outros produtos
        </Link>
      </div>
    );
  }

  const selectedColor = color ?? product.colors[0].name;
  const unitsOf = (option: string) => product.stock[stockKey(selectedColor, option)] ?? 0;
  const available = size ? unitsOf(size) : 0;
  const soldOut = product.sizes.every((option) => unitsOf(option) === 0);
  const amount = Math.max(1, Math.min(quantity, available));

  const related = products
    .filter(
      (other) =>
        other.active &&
        other.slug !== slug &&
        (other.line === product.line || other.type === product.type),
    )
    .slice(0, 4);

  const tags = [
    { label: PRODUCT_TYPES[product.type], href: `/explorar?tipo=${product.type}` },
    { label: product.line, href: `/explorar?q=${encodeURIComponent(product.line)}` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 pb-24 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <ProductThumb
          product={product}
          color={selectedColor}
          className="aspect-square w-full rounded-2xl lg:aspect-auto lg:h-[min(44rem,calc(100svh-8rem))]"
        />

        <div className="self-center">
          <ul className="flex flex-wrap gap-2">
            {tags.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:bg-muted block rounded-full border border-black/20 px-3.5 py-1.5 text-sm"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <h1 className="font-heading mt-4 text-4xl text-balance sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-2xl tabular-nums">{formatCents(product.priceCents)}</p>
          <p className="mt-4 max-w-[52ch] leading-relaxed">{product.description}</p>

          <fieldset className="mt-7">
            <legend className="mb-2.5">
              Cor: <strong className="font-medium">{selectedColor}</strong>
            </legend>
            <div className="flex gap-2.5">
              {product.colors.map(({ name, hex }) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={name === selectedColor}
                  onClick={() => setColor(name)}
                  className="aria-pressed:ring-foreground size-11 rounded-full ring-1 ring-black/20 ring-offset-3 aria-pressed:ring-2"
                  style={{ background: hex }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="mb-2.5">Tamanho</legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => {
                const empty = unitsOf(option) === 0;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={empty}
                    aria-pressed={option === size}
                    aria-label={empty ? `${option}, esgotado` : option}
                    onClick={() => setSize(option)}
                    className={cn(
                      "h-12 min-w-14 rounded-full border px-4 font-medium",
                      empty && "text-muted-foreground border-dashed border-black/30 line-through",
                      !empty && "hover:border-foreground border-black/25",
                      option === size && !empty && "bg-foreground text-white",
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm">
              {soldOut
                ? `Esgotado em ${selectedColor}.`
                : !size
                  ? "Escolha um tamanho."
                  : available === 0
                    ? `${size} está esgotado em ${selectedColor}.`
                    : available <= LOW_STOCK
                      ? `Restam ${available} no tamanho ${size}.`
                      : "Disponível em estoque."}
            </p>
          </fieldset>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Quantity label={product.name} value={amount} max={available} onChange={setQuantity} />
            <button
              type="button"
              disabled={!size || available === 0}
              onClick={() =>
                size && addToCart({ slug, color: selectedColor, size, quantity: amount })
              }
              className="bg-foreground disabled:bg-muted disabled:text-muted-foreground h-13 min-w-56 flex-1 rounded-full px-8 font-medium text-white hover:opacity-85 disabled:opacity-100"
            >
              {soldOut ? "Esgotado" : "Adicionar ao carrinho"}
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-heading mb-6 text-3xl">Combina com</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {related.map((other) => (
              <ProductCard key={other.slug} product={other} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
