"use client";

import { ChartColumn, ExternalLink, Package, Shirt } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Mark, Wordmark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

const LINKS = [
  { href: "/admin", label: "Vendas", icon: ChartColumn },
  { href: "/admin/produtos", label: "Produtos", icon: Shirt },
  { href: "/admin/pedidos", label: "Pedidos", icon: Package },
];

export function AdminNav() {
  const pathname = usePathname();
  const resetDemo = useShop((shop) => shop.resetDemo);
  const link = "flex min-h-11 items-center gap-3 rounded-lg px-3";

  return (
    <aside className="bg-foreground flex flex-col gap-4 p-4 text-white lg:sticky lg:top-0 lg:h-svh lg:w-60 lg:p-5">
      <Link href="/admin" aria-label="Admin JuBri" className="flex items-center gap-3 lg:mb-4">
        <Mark className="h-9" />
        <Wordmark className="w-20" />
      </Link>
      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
        {LINKS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={cn(link, "hover:bg-white/10 aria-[current=page]:bg-white/15")}
          >
            <Icon className="size-4.5" strokeWidth={1.7} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex flex-wrap gap-1 text-sm lg:mt-auto lg:flex-col">
        <p className="px-3 text-white/75 max-lg:w-full">
          Esboço com dados de exemplo. Ainda sem login.
        </p>
        <button type="button" onClick={resetDemo} className={cn(link, "hover:bg-white/10")}>
          Restaurar exemplos
        </button>
        <Link href="/" className={cn(link, "hover:bg-white/10")}>
          <ExternalLink className="size-4" />
          Ver a loja
        </Link>
      </div>
    </aside>
  );
}
