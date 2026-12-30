import type { Metadata } from "next";

import { AdminProducts } from "@/components/admin/admin-products";

export const metadata: Metadata = { title: "Produtos" };

export default function AdminProductsPage() {
  return <AdminProducts />;
}
