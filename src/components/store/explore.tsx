"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { PRODUCT_TYPES, SIZES } from "@/lib/catalog";
import { filterProducts, parseFilters, SORTS } from "@/lib/search";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

import { ProductCard } from "./product-card";

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "h-10 min-w-10 shrink-0 rounded-full border px-4 text-sm transition-colors",
        selected ? "bg-foreground border-transparent text-white" : "hover:bg-muted border-black/20",
      )}
    >
      {children}
    </button>
  );
}

export function Explore() {
  const router = useRouter();
  const params = useSearchParams();
  const products = useShop((shop) => shop.products);

  const filters = parseFilters(new URLSearchParams(params));
  const results = filterProducts(products, filters);

  /** Clicking the selected option again clears it. */
  const toggle = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (next.get(key) === value) next.delete(key);
    else next.set(key, value);
    router.replace(`/explorar?${next}`, { scroll: false });
  };

  const title = filters.query
    ? `“${filters.query}”`
    : filters.type
      ? PRODUCT_TYPES[filters.type]
      : "Explorar";

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6">
      <h1 className="font-heading text-4xl text-balance sm:text-6xl">{title}</h1>

      <div
        role="group"
        aria-label="Tipo de peça"
        className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {Object.entries(PRODUCT_TYPES).map(([type, label]) => (
          <Chip key={type} selected={filters.type === type} onClick={() => toggle("tipo", type)}>
            {label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[13rem_1fr]">
        <div className="space-y-7">
          <fieldset>
            <legend className="mb-2.5 font-medium">Tamanho em estoque</legend>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((size) => (
                <Chip
                  key={size}
                  selected={filters.size === size}
                  onClick={() => toggle("tamanho", size)}
                >
                  {size}
                </Chip>
              ))}
            </div>
          </fieldset>
          <label className="flex min-h-10 items-center gap-3">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={() => toggle("disponivel", "1")}
              className="accent-foreground size-4.5"
            />
            Só disponíveis
          </label>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p role="status">
              {results.length} {results.length === 1 ? "produto" : "produtos"}
            </p>
            <label className="flex items-center gap-2 text-sm">
              Ordenar por
              <select
                value={filters.sort}
                onChange={(event) => {
                  const next = new URLSearchParams(params);
                  next.set("ordem", event.target.value);
                  router.replace(`/explorar?${next}`, { scroll: false });
                }}
                className="h-10 rounded-full border border-black/20 bg-white px-3"
              >
                {Object.entries(SORTS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
              {results.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-muted rounded-xl px-6 py-14">
              <p className="font-heading text-2xl">Nenhuma peça com esses filtros.</p>
              <p className="mt-2">Tente outro tamanho ou uma busca mais curta.</p>
              <Link
                href="/explorar"
                className="mt-4 inline-block underline underline-offset-4"
                replace
              >
                Limpar tudo
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
