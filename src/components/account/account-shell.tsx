"use client";

import { LogOut, MapPin, Package, Settings, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Mark } from "@/components/brand/logo";
import { firstName } from "@/lib/account";
import { cn } from "@/lib/utils";
import { currentAccount, useShop } from "@/stores/shop";

import { AuthForm } from "./auth-form";

const LINKS = [
  { href: "/conta", label: "Meus dados", icon: UserRound },
  { href: "/conta/pedidos", label: "Meus pedidos", icon: Package },
  { href: "/conta/enderecos", label: "Endereços", icon: MapPin },
  { href: "/conta/configuracoes", label: "Configurações", icon: Settings },
];

export function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ready = useShop((shop) => shop.ready);
  const account = useShop(currentAccount);
  const signOut = useShop((shop) => shop.signOut);

  // The page stays in the first HTML, hidden, so Next.js can prerender it for instant navigation.
  if (!ready) {
    return (
      <div className="min-h-svh">
        <div hidden>{children}</div>
      </div>
    );
  }

  if (!account) {
    return (
      <section className="bg-concrete relative -mt-24 grid min-h-svh place-items-center overflow-hidden px-4 pt-28 pb-12">
        <Mark className="absolute top-[-20%] left-1/2 h-[150%] -translate-x-1/2 text-white/12" />
        <div className="glass relative w-full max-w-md rounded-[1.75rem] p-6 sm:p-9">
          <h1 className="font-heading mb-6 text-4xl">Sua conta</h1>
          <AuthForm />
          <p className="mt-4 border-t border-black/15 pt-4 text-center text-sm">
            Comprou sem conta?{" "}
            <Link href="/acompanhar" className="underline underline-offset-4">
              Acompanhar pedido
            </Link>
          </p>
        </div>
      </section>
    );
  }

  const item = "flex min-h-11 items-center gap-3 rounded-full px-4 text-left hover:bg-muted";

  return (
    <div className="mx-auto min-h-[75svh] max-w-7xl px-4 pt-6 pb-24 sm:px-6">
      <p className="font-heading text-4xl sm:text-6xl">Olá, {firstName(account.name)}.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-14">
        <nav
          aria-label="Minha conta"
          className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1 lg:self-start"
        >
          {LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                item,
                "aria-[current=page]:bg-foreground aria-[current=page]:text-white",
              )}
            >
              <Icon className="size-4.5" strokeWidth={1.7} />
              {label}
            </Link>
          ))}
          <button type="button" onClick={signOut} className={item}>
            <LogOut className="size-4.5" strokeWidth={1.7} />
            Sair
          </button>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
