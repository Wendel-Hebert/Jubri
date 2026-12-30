export const PRODUCT_TYPES = {
  blusa: "Blusas",
  short: "Shorts",
  calca: "Calças",
  top: "Tops",
} as const;

export type ProductType = keyof typeof PRODUCT_TYPES;

export type Color = { name: string; hex: string };

export type Product = {
  slug: string;
  name: string;
  type: ProductType;
  /** Product line, such as "Dry Fit". */
  line: string;
  description: string;
  priceCents: number;
  colors: Color[];
  sizes: string[];
  /** Units per variant, keyed by stockKey(). */
  stock: Record<string, number>;
  active: boolean;
  isNew: boolean;
  sold: number;
};

export const SIZES = ["P", "M", "G", "GG"];

export const stockKey = (color: string, size: string) => `${color}/${size}`;

export const totalStock = (product: Product) =>
  Object.values(product.stock).reduce((sum, units) => sum + units, 0);

export const sizeInStock = (product: Product, size: string) =>
  product.colors.some((color) => (product.stock[stockKey(color.name, size)] ?? 0) > 0);
