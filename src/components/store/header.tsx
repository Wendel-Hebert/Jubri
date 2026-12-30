"use client";

import { Menu, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { Suspense, useState } from "react";

import { Mark, Wordmark } from "@/components/brand/logo";
import { PRODUCT_TYPES } from "@/lib/catalog";
import { currentAccount, useShop } from "@/stores/shop";

import { SearchBox } from "./search-box";

const LINKS = [
  { href: "/explorar", label: "Explorar" },
  ...Object.entries(PRODUCT_TYPES).map(([type, label]) => ({
    href: `/explorar?tipo=${type}`,
    label,
  })),
  { href: "/conta/pedidos", label: "Meus pedidos" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const count = useShop((shop) => shop.cart.reduce((sum, item) => sum + item.quantity, 0));
  const account = useShop(currentAccount);
  const setCartOpen = useShop((shop) => shop.setCartOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className="glass mx-auto max-w-7xl rounded-[1.75rem] px-4 sm:px-5">
        <div className="flex h-14 items-center gap-6">
          <Link
            href="/"
            aria-label="JuBri, página inicial"
            className="flex shrink-0 items-center gap-2.5"
            onClick={closeMenu}
          >
            <span data-brand="mark">
              <Mark className="h-9" />
            </span>
            <span data-brand="word">
              <Wordmark className="w-[4.5rem]" />
            </span>
          </Link>

          <nav
            aria-label="Principal"
            className="hidden shrink-0 items-center gap-5 text-sm lg:flex"
          >
            {LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="underline-offset-8 hover:underline">
                {label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden w-full max-w-sm sm:block">
            <Suspense>
              <SearchBox />
            </Suspense>
          </div>

          <div className="ml-auto flex items-center gap-1 sm:ml-0">
            <Link
              href="/conta"
              onClick={closeMenu}
              aria-label={account ? `Minha conta, ${account.name}` : "Entrar ou criar conta"}
              className="grid size-11 place-items-center rounded-full hover:bg-white/60"
            >
              {account ? (
                <span className="bg-foreground grid size-8 place-items-center rounded-full text-sm font-medium text-white">
                  {account.name[0].toUpperCase()}
                </span>
              ) : (
                <UserRound className="size-5" strokeWidth={1.6} />
              )}
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
              className="relative grid size-11 place-items-center rounded-full hover:bg-white/60"
            >
              <ShoppingBag className="size-5" strokeWidth={1.6} />
              {count > 0 && (
                <span className="bg-foreground absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 text-[0.7rem] font-medium text-white tabular-nums">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="menu"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="grid size-11 place-items-center rounded-full hover:bg-white/60 lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="menu" className="space-y-3 border-t border-black/10 py-4 lg:hidden">
            <div className="sm:hidden">
              <Suspense>
                <SearchBox onNavigate={closeMenu} />
              </Suspense>
            </div>
            <nav aria-label="Menu" className="grid">
              {LINKS.map(({ href, label }) => (
                <Link key={href} href={href} onClick={closeMenu} className="py-2.5 text-lg">
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
