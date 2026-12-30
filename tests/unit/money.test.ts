import { describe, expect, it } from "vitest";

import { formatCents } from "@/lib/money";

// Intl separates "R$" from the number with a non-breaking space.
const normalize = (text: string) => text.replace(/\s/g, " ");

describe("formatCents", () => {
  it.each([
    [12990, "R$ 129,90"],
    [5, "R$ 0,05"],
    [0, "R$ 0,00"],
    [123456789, "R$ 1.234.567,89"],
  ])("formats %i cents", (cents, expected) => {
    expect(normalize(formatCents(cents))).toBe(expected);
  });
});
