import type { Metadata } from "next";
import { Suspense } from "react";

import { Explore } from "@/components/store/explore";

export const metadata: Metadata = { title: "Explorar" };

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <Explore />
    </Suspense>
  );
}
