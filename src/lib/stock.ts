import { stockKey, type Product } from "./catalog";

export type CartItem = { slug: string; color: string; size: string; quantity: number };

export type CartIssue = { item: CartItem; available: number };

export const sameVariant = (a: Omit<CartItem, "quantity">, b: Omit<CartItem, "quantity">) =>
  a.slug === b.slug && a.color === b.color && a.size === b.size;

/** Units that can be sold now. A product taken off the site has none. */
export function availableUnits(
  products: Product[],
  { slug, color, size }: Omit<CartItem, "quantity">,
): number {
  const product = products.find((candidate) => candidate.slug === slug);
  return product?.active ? (product.stock[stockKey(color, size)] ?? 0) : 0;
}

/** Every cart line that asks for more than the stock has. Empty means the order can go on. */
export function findCartIssues(cart: CartItem[], products: Product[]): CartIssue[] {
  return cart
    .map((item) => ({ item, available: availableUnits(products, item) }))
    .filter(({ item, available }) => item.quantity > available);
}

/** Returns the products with the cart's units removed from stock. */
export function takeFromStock(cart: CartItem[], products: Product[]): Product[] {
  return products.map((product) => {
    const items = cart.filter((item) => item.slug === product.slug);
    if (items.length === 0) return product;

    const stock = { ...product.stock };
    let sold = product.sold;
    for (const { color, size, quantity } of items) {
      stock[stockKey(color, size)] -= quantity;
      sold += quantity;
    }
    return { ...product, stock, sold };
  });
}
