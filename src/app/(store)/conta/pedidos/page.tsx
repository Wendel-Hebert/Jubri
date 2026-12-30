import type { Metadata } from "next";

import { MyOrders } from "@/components/store/my-orders";

export const metadata: Metadata = { title: "Meus pedidos" };

export default function OrdersPage() {
  return <MyOrders />;
}
