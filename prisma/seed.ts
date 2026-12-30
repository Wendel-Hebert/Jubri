import { db } from "../src/lib/db";

const SIZES = ["P", "M", "G"];

const categories = [
  { name: "Leggings", slug: "leggings" },
  { name: "Tops", slug: "tops" },
  { name: "Camisetas", slug: "camisetas" },
];

// Made-up sample products. Real ones come from the store in Phase 2.
const products = [
  {
    name: "Legging Exemplo",
    code: "LEG",
    category: "leggings",
    price: 12990,
    colors: ["Preto", "Verde"],
    stock: 10,
  },
  {
    name: "Short Legging Exemplo",
    code: "SHL",
    category: "leggings",
    price: 8990,
    colors: ["Preto"],
    stock: 6,
  },
  {
    name: "Top Exemplo",
    code: "TOP",
    category: "tops",
    price: 7990,
    colors: ["Preto", "Rosa"],
    stock: 8,
  },
  {
    name: "Camiseta Dry Exemplo",
    code: "CAM",
    category: "camisetas",
    price: 6990,
    colors: ["Branco"],
    stock: 0,
  },
];

async function main() {
  for (const category of categories) {
    await db.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
    });
  }

  for (const { name, code, category, price, colors, stock } of products) {
    const slug = name.toLowerCase().replaceAll(" ", "-");
    // An existing product is left alone, so seeding twice changes nothing.
    await db.product.upsert({
      where: { slug },
      update: {},
      create: {
        name,
        slug,
        description: "Produto de exemplo para desenvolvimento.",
        basePriceCents: price,
        category: { connect: { slug: category } },
        variants: {
          create: colors.flatMap((color) =>
            SIZES.map((size) => ({
              size,
              color,
              sku: `${code}-${color}-${size}`.toUpperCase(),
              stock,
              weightGrams: 250,
              widthCm: 20,
              heightCm: 4,
              lengthCm: 25,
            })),
          ),
        },
      },
    });
  }

  console.log(`Seed ok: ${await db.product.count()} products`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
