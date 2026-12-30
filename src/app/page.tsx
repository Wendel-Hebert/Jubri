import { connection } from "next/server";
import { Suspense } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatCents } from "@/lib/money";
import { listActiveProducts } from "@/server/products";

async function ProductList() {
  // Read stock and prices on each request, never at build time.
  await connection();
  const products = await listActiveProducts();

  if (products.length === 0) return <p>Nenhum produto cadastrado.</p>;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <Card className="h-full">
            <CardHeader>
              <p className="text-muted-foreground text-sm">{product.category.name}</p>
              <h2 className="font-semibold">{product.name}</h2>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span>{formatCents(product.basePriceCents)}</span>
              {!product.inStock && <Badge variant="secondary">Esgotado</Badge>}
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

// Placeholder home. The real layout comes in Phase 1, with the brand palette.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold">JuBri</h1>
      <Suspense fallback={<p>Carregando produtos…</p>}>
        <ProductList />
      </Suspense>
    </main>
  );
}
