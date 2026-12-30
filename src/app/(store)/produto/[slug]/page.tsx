import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductView } from "@/components/store/product-view";

export const metadata: Metadata = { title: "Produto" };

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      {params.then(({ slug }) => (
        <ProductView key={slug} slug={slug} />
      ))}
    </Suspense>
  );
}
