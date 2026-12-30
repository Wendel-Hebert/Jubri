"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { formatCents } from "@/lib/money";
import { availableUnits } from "@/lib/stock";
import { useShop } from "@/stores/shop";

import { ProductThumb } from "./product-thumb";
import { Quantity } from "./quantity";

export function CartDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { cart, products, cartOpen, setCartOpen, setQuantity, removeFromCart } = useShop();

  useEffect(() => {
    if (cartOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [cartOpen]);

  const close = () => setCartOpen(false);
  const lines = cart.flatMap((item) => {
    const product = products.find(({ slug }) => slug === item.slug);
    return product ? [{ item, product, available: availableUnits(products, item) }] : [];
  });
  const total = lines.reduce(
    (sum, { item, product }) => sum + item.quantity * product.priceCents,
    0,
  );

  return (
    <dialog
      ref={dialog}
      aria-label="Carrinho"
      onClose={close}
      onClick={(event) => event.target === dialog.current && close()}
      className="drawer glass text-foreground fixed inset-y-3 right-3 left-auto m-0 h-auto max-h-none w-[calc(100vw-1.5rem)] max-w-md overflow-hidden rounded-[1.75rem] p-0"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-4 pr-4 pl-6">
          <h2 className="font-heading text-2xl">Carrinho</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fechar carrinho"
            className="grid size-11 place-items-center rounded-full hover:bg-white/60"
          >
            <X className="size-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 px-6 py-8">
            <p>Seu carrinho está vazio.</p>
            <Link
              href="/explorar"
              onClick={close}
              className="mt-3 inline-block underline underline-offset-4"
            >
              Explorar produtos
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-3">
              {lines.map(({ item, product, available }) => (
                <li
                  key={`${item.slug}-${item.color}-${item.size}`}
                  className="flex gap-4 rounded-2xl bg-white/80 p-3"
                >
                  <ProductThumb product={product} color={item.color} className="size-24" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <Link href={`/produto/${item.slug}`} onClick={close} className="font-medium">
                        {product.name}
                      </Link>
                      <span className="tabular-nums">
                        {formatCents(product.priceCents * item.quantity)}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {item.color}, tamanho {item.size}
                    </p>
                    {item.quantity > available && (
                      <p className="mt-1 text-sm font-semibold">
                        {available === 0
                          ? "Esgotou. Remova para continuar."
                          : `Só há ${available} em estoque.`}
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <Quantity
                        label={product.name}
                        value={item.quantity}
                        max={available}
                        onChange={(quantity) => setQuantity(item, quantity)}
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(item)}
                        className="py-2 text-sm underline underline-offset-4"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-4 p-6">
              <p className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums">{formatCents(total)}</span>
              </p>
              <Link
                href="/checkout"
                onClick={close}
                className="bg-foreground block rounded-full py-3.5 text-center font-medium text-white hover:opacity-85"
              >
                Finalizar compra
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
