import Link from "next/link";

import { Diamond, Mark, Wordmark } from "@/components/brand/logo";
import { PRODUCT_TYPES } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-10 px-6 py-14">
        <div className="flex items-center gap-4">
          <Mark className="h-16" />
          <div>
            <Wordmark className="w-28" />
            <p className="font-heading mt-2">Sofisticação e sutileza</p>
          </div>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          {Object.entries(PRODUCT_TYPES).map(([type, label]) => (
            <Link
              key={type}
              href={`/explorar?tipo=${type}`}
              className="underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          ))}
          <Diamond className="size-1.5" />
          <Link href="/acompanhar" className="underline-offset-4 hover:underline">
            Acompanhar pedido
          </Link>
          <Link href="/admin" className="underline-offset-4 hover:underline">
            Admin (esboço)
          </Link>
        </nav>
      </div>
    </footer>
  );
}
