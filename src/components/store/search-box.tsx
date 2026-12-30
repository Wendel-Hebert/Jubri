"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

import { formatCents } from "@/lib/money";
import { searchProducts } from "@/lib/search";
import { useShop } from "@/stores/shop";

import { ProductThumb } from "./product-thumb";

export function SearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const current = useSearchParams().get("q") ?? "";
  const products = useShop((shop) => shop.products);
  const [text, setText] = useState(current);
  const [shown, setShown] = useState(current);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Follow the address when it changes from outside, such as "limpar filtros".
  if (shown !== current) {
    setShown(current);
    setText(current);
  }

  const query = text.trim();
  const results = query
    ? searchProducts(
        products.filter((product) => product.active),
        query,
      )
    : [];

  const leave = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(event) => {
        if (!box.current?.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          leave();
          router.push(query ? `/explorar?q=${encodeURIComponent(query)}` : "/explorar");
        }}
      >
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
        <input
          type="search"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Buscar"
          aria-label="Buscar por peça, linha, cor ou tamanho"
          className="placeholder:text-foreground/60 h-10 w-full rounded-full border border-black/15 bg-white/60 pr-4 pl-10 text-base outline-none focus-visible:border-black focus-visible:bg-white sm:text-sm"
        />
      </form>

      {open && query && (
        <div className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-xl">
          {results.slice(0, 4).map((product) => (
            <Link
              key={product.slug}
              href={`/produto/${product.slug}`}
              onClick={leave}
              className="hover:bg-muted flex items-center gap-3 rounded-xl p-2 text-sm"
            >
              <ProductThumb product={product} className="size-11" />
              <span className="flex-1">{product.name}</span>
              <span className="tabular-nums">{formatCents(product.priceCents)}</span>
            </Link>
          ))}
          <p className="text-muted-foreground px-2 py-2 text-sm" role="status">
            {results.length === 0
              ? "Nada encontrado. Tente o tipo da peça, a linha ou a cor."
              : `${results.length} ${results.length === 1 ? "produto" : "produtos"}. Enter para ver com filtros.`}
          </p>
        </div>
      )}
    </div>
  );
}
