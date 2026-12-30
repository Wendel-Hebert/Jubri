import { describe, expect, it } from "vitest";

import { filterProducts, parseFilters, searchProducts } from "@/lib/search";
import { PRODUCTS } from "@/mocks/products";

const find = (query: string) => searchProducts(PRODUCTS, query).map(({ slug }) => slug);

describe("searchProducts", () => {
  it("crosses type, line and size, forgiving typos", () => {
    expect(find("blusa dryfite m")).toEqual(["camiseta-dry-treino", "blusa-dry-leve"]);
  });

  it("only returns sizes that are in stock", () => {
    // The Dry Leve blouse has no units in G.
    expect(find("blusa dry fit g")).toEqual(["camiseta-dry-treino"]);
  });

  it("ignores accents, plurals and small words", () => {
    expect(find("calcas de moletom")).toEqual(find("CALÇA moletom"));
    expect(find("calcas de moletom")).toEqual(["calca-jogger-ritmo"]);
  });

  it("finds by synonym and color", () => {
    expect(find("legging")).toContain("legging-sustenta");
    expect(find("short azul")).toEqual(["short-dry-corrida"]);
  });

  it("ignores the word feminina, since the whole store is for women", () => {
    expect(find("legging feminina")).toEqual(find("legging"));
  });

  it("returns nothing for unknown words", () => {
    expect(find("panela")).toEqual([]);
  });
});

describe("filterProducts", () => {
  const filter = (query: string) =>
    filterProducts(PRODUCTS, parseFilters(new URLSearchParams(query)));

  it("hides sold-out products when asked", () => {
    const slugs = (query: string) => filter(query).map(({ slug }) => slug);
    expect(slugs("tipo=top")).toContain("top-dry-alca");
    expect(slugs("tipo=top&disponivel=1")).not.toContain("top-dry-alca");
  });

  it("ignores invalid values in the address", () => {
    expect(filter("tipo=toString&ordem=constructor")).toHaveLength(PRODUCTS.length);
  });
});
