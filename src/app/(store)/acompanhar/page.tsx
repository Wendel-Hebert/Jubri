import type { Metadata } from "next";

import { TrackOrder } from "@/components/store/track-order";

export const metadata: Metadata = { title: "Acompanhar pedido" };

export default function TrackOrderPage() {
  return <TrackOrder />;
}
