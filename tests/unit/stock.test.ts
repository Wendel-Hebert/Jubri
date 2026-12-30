import { describe, expect, it } from "vitest";

import { availableUnits, findCartIssues, takeFromStock } from "@/lib/stock";
import { PRODUCTS } from "@/mocks/products";

const item = { slug: "legging-sustenta", color: "Vinho", size: "M", quantity: 2 };

describe("stock", () => {
  it("accepts a cart that fits the stock", () => {
    expect(findCartIssues([item], PRODUCTS)).toEqual([]);
  });

  it("reports how many are left when the cart asks for more", () => {
    const tooMany = { ...item, quantity: 15 };
    expect(findCartIssues([tooMany], PRODUCTS)).toEqual([{ item: tooMany, available: 14 }]);
  });

  it("treats products taken off the site as unavailable", () => {
    const products = PRODUCTS.map((product) => ({ ...product, active: false }));
    expect(availableUnits(products, item)).toBe(0);
  });

  it("removes only the bought variant and leaves the input untouched", () => {
    const after = takeFromStock([item], PRODUCTS);
    expect(availableUnits(after, item)).toBe(12);
    expect(availableUnits(after, { ...item, size: "P" })).toBe(7);
    expect(availableUnits(PRODUCTS, item)).toBe(14);
  });
});
