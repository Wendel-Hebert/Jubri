import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { Garment } from "./garment";

export function ProductThumb({
  product,
  color,
  className,
}: {
  product: Product;
  color?: string;
  className?: string;
}) {
  const { hex } = product.colors.find(({ name }) => name === color) ?? product.colors[0];
  return (
    <span className={cn("bg-sand-light grid shrink-0 place-items-center rounded-lg", className)}>
      <Garment type={product.type} color={hex} className="size-[86%]" />
    </span>
  );
}
