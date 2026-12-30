const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Formats integer cents as Brazilian reais: 12990 becomes "R$ 129,90". */
export function formatCents(cents: number): string {
  return brl.format(cents / 100);
}
