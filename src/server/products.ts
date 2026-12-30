import { db } from "@/lib/db";

export async function listActiveProducts() {
  const products = await db.product.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    include: {
      category: { select: { name: true } },
      variants: { select: { stock: true } },
    },
  });

  return products.map(({ variants, ...product }) => ({
    ...product,
    inStock: variants.some((variant) => variant.stock > 0),
  }));
}
