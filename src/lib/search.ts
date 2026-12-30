import { SIZES, PRODUCT_TYPES, sizeInStock, type Product, type ProductType } from "./catalog";

const SYNONYMS: Record<ProductType, string> = {
  blusa: "camiseta camisa regata",
  short: "bermuda",
  calca: "legging",
  top: "sutia",
};

// The whole store is for women, so "feminina" narrows nothing.
const IGNORED = new Set(
  "a as o os e um uma de da do para pra com em no na tamanho tam feminino feminina femininos femininas mulher".split(
    " ",
  ),
);

const words = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Edit distance, to forgive typos such as "dryfite". */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

function matches(term: string, keyword: string): boolean {
  if (keyword.startsWith(term)) return true;
  if (term.length < 4) return false;
  return distance(term, keyword) <= (term.length >= 8 ? 2 : 1);
}

function keywords(product: Product): string[] {
  const line = words(product.line);
  return [
    ...words(product.name),
    ...line,
    line.join(""), // "Dry Fit" is also found as "dryfit"
    ...words(PRODUCT_TYPES[product.type]),
    product.type,
    ...words(SYNONYMS[product.type]),
    ...product.colors.flatMap((color) => words(color.name)),
  ];
}

/**
 * Every word must match something: type, line, name or color.
 * A size (such as "m") must be in stock, so "blusa dryfit m" only lists what can be bought in M.
 */
export function searchProducts(products: Product[], query: string): Product[] {
  const terms = words(query).filter((term) => !IGNORED.has(term));
  const sizes = new Set(SIZES.map((size) => size.toLowerCase()));

  return products.filter((product) => {
    const known = keywords(product);
    return terms.every((term) =>
      sizes.has(term)
        ? sizeInStock(product, term.toUpperCase())
        : known.some((keyword) => matches(term, keyword)),
    );
  });
}

export type Filters = {
  query: string;
  type?: ProductType;
  size?: string;
  inStockOnly: boolean;
  sort: Sort;
};

export const SORTS = {
  novidades: "Novidades",
  "mais-comprados": "Mais comprados",
  "menor-preco": "Menor preço",
  "maior-preco": "Maior preço",
} as const;

export type Sort = keyof typeof SORTS;

const COMPARE: Record<Sort, (a: Product, b: Product) => number> = {
  novidades: (a, b) => Number(b.isNew) - Number(a.isNew),
  "mais-comprados": (a, b) => b.sold - a.sold,
  "menor-preco": (a, b) => a.priceCents - b.priceCents,
  "maior-preco": (a, b) => b.priceCents - a.priceCents,
};

export function filterProducts(products: Product[], filters: Filters): Product[] {
  const { query, type, size, inStockOnly, sort } = filters;
  return searchProducts(products, query)
    .filter(
      (product) =>
        product.active &&
        (!type || product.type === type) &&
        (!size || sizeInStock(product, size)) &&
        (!inStockOnly || product.sizes.some((s) => sizeInStock(product, s))),
    )
    .sort(COMPARE[sort]);
}

export function parseFilters(params: URLSearchParams): Filters {
  const type = params.get("tipo");
  const size = params.get("tamanho");
  const sort = params.get("ordem");
  return {
    query: params.get("q") ?? "",
    type: type && Object.hasOwn(PRODUCT_TYPES, type) ? (type as ProductType) : undefined,
    size: size && SIZES.includes(size) ? size : undefined,
    inStockOnly: params.get("disponivel") === "1",
    sort: sort && Object.hasOwn(SORTS, sort) ? (sort as Sort) : "novidades",
  };
}
