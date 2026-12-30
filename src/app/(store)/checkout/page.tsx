import type { Metadata } from "next";

import { Checkout } from "@/components/store/checkout";

export const metadata: Metadata = { title: "Finalizar compra" };

export default function CheckoutPage() {
  return <Checkout />;
}
