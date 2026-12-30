"use client";

import Link from "next/link";
import { useState } from "react";

import { AddressFields, readAddress } from "@/components/account/address-fields";
import { AuthForm } from "@/components/account/auth-form";
import { Field, formText } from "@/components/account/field";
import { normalizeEmail } from "@/lib/account";
import { formatCents } from "@/lib/money";
import { PAYMENT_METHODS, type PaymentMethod } from "@/lib/orders";
import type { CartIssue } from "@/lib/stock";
import { currentAccount, useShop } from "@/stores/shop";

import { ProductThumb } from "./product-thumb";

const SHIPPING = [
  { id: "economico", label: "Econômico", days: "6 a 9 dias úteis", cents: 1990 },
  { id: "expresso", label: "Expresso", days: "2 a 3 dias úteis", cents: 3490 },
];

const NEW_ADDRESS = "new";

const PAYMENT_HINT: Record<PaymentMethod, string> = {
  pix: "O QR code aparece depois de confirmar.",
  cartao: "Os dados do cartão entram na tela segura do Mercado Pago.",
  boleto: "Vence em 3 dias. O estoque só é separado depois do pagamento.",
};

export function Checkout() {
  const { cart, products, ready, placeOrder, setCartOpen, updateAccount } = useShop();
  const account = useShop(currentAccount);
  const [signingIn, setSigningIn] = useState(false);
  const [addressId, setAddressId] = useState<string>();
  const [shipping, setShipping] = useState(SHIPPING[0]);
  const [payment, setPayment] = useState<PaymentMethod>("pix");
  const [issues, setIssues] = useState<CartIssue[]>([]);
  const [orderNumber, setOrderNumber] = useState<number>();

  if (orderNumber) {
    return (
      <div className="mx-auto min-h-[65svh] max-w-3xl px-6 py-16">
        <h1 className="font-heading text-4xl sm:text-5xl">Pedido {orderNumber} confirmado.</h1>
        <p className="mt-4 text-lg">
          As peças já saíram do estoque. É um pedido de demonstração: nada foi cobrado.
        </p>
        {!account && (
          <p className="mt-3 text-lg">
            Anote o número {orderNumber}. Com ele e o seu e-mail, você acompanha a entrega.
          </p>
        )}
        <Link
          href={account ? "/conta/pedidos" : "/acompanhar"}
          className="bg-foreground mt-8 inline-block rounded-full px-7 py-3.5 font-medium text-white"
        >
          Acompanhar pedido
        </Link>
      </div>
    );
  }

  if (!ready) return <div className="min-h-svh" />;

  const lines = cart.flatMap((item) => {
    const product = products.find(({ slug }) => slug === item.slug);
    return product ? [{ item, product }] : [];
  });

  if (lines.length === 0) {
    return (
      <div className="mx-auto min-h-[65svh] max-w-3xl px-6 py-16">
        <h1 className="font-heading text-4xl">Seu carrinho está vazio.</h1>
        <Link href="/explorar" className="mt-4 inline-block underline underline-offset-4">
          Explorar produtos
        </Link>
      </div>
    );
  }

  if (!account && signingIn) {
    return (
      <div className="mx-auto min-h-[65svh] max-w-md px-4 pt-6 pb-24">
        <h1 className="font-heading text-4xl">Entrar na conta</h1>
        <p className="mt-3 mb-6">Seu carrinho continua guardado.</p>
        <div className="bg-muted rounded-[1.75rem] p-6">
          <AuthForm />
        </div>
        <button
          type="button"
          onClick={() => setSigningIn(false)}
          className="mx-auto mt-4 block py-2 underline underline-offset-4"
        >
          Continuar sem conta
        </button>
      </div>
    );
  }

  const addresses = account?.addresses ?? [];
  // The first address is the default. None is picked when the buyer chose to type a new one.
  const savedAddress =
    addressId === NEW_ADDRESS
      ? undefined
      : (addresses.find(({ id }) => id === addressId) ?? addresses[0]);

  const subtotal = lines.reduce(
    (sum, { item, product }) => sum + product.priceCents * item.quantity,
    0,
  );

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const address = savedAddress ?? readAddress(data);
    const cpf = formText(data, "cpf");
    const buyer = {
      name: account?.name ?? formText(data, "name"),
      email: account?.email ?? normalizeEmail(formText(data, "email")),
      cpf,
      street: address.street,
      city: address.city,
      state: address.state,
      cep: address.cep,
    };
    const result = placeOrder({ buyer, payment, shippingCents: shipping.cents });
    if (result.ok) {
      if (account) {
        const label = `Endereço ${addresses.length + 1}`;
        updateAccount({
          cpf,
          addresses: savedAddress
            ? addresses
            : [...addresses, { ...address, id: crypto.randomUUID(), label }],
        });
      }
      setOrderNumber(result.number);
      window.scrollTo(0, 0);
    } else {
      setIssues(result.issues);
    }
  };

  const option =
    "flex cursor-pointer items-center gap-3 rounded-xl border border-black/20 p-4 has-checked:border-foreground has-checked:bg-muted";

  return (
    <form
      onSubmit={submit}
      className="mx-auto grid max-w-7xl gap-10 px-4 pt-6 pb-24 sm:px-6 lg:grid-cols-[1fr_24rem] lg:gap-16"
    >
      <div className="space-y-12">
        <div>
          <h1 className="font-heading text-4xl sm:text-5xl">Finalizar compra</h1>
          <p className="mt-3">Tela de demonstração. Nada é cobrado.</p>
        </div>

        {!account && (
          <fieldset>
            <legend className="font-heading mb-4 text-2xl">Seus dados</legend>
            <p className="mb-4">
              Você pode comprar sem criar conta. Já tem uma?{" "}
              <button
                type="button"
                onClick={() => setSigningIn(true)}
                className="underline underline-offset-4"
              >
                Entrar
              </button>
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Nome completo"
                name="name"
                autoComplete="name"
                pattern=".*\S.*"
                title="Digite seu nome"
              />
              <Field
                label="E-mail (para acompanhar o pedido)"
                name="email"
                type="email"
                autoComplete="email"
              />
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend className="font-heading mb-4 text-2xl">Entrega</legend>
          {addresses.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {addresses.map((address) => (
                <label key={address.id} className={option}>
                  <input
                    type="radio"
                    name="address"
                    checked={address.id === savedAddress?.id}
                    onChange={() => setAddressId(address.id)}
                    className="accent-foreground size-4 shrink-0"
                  />
                  <span>
                    {address.label}
                    <span className="text-muted-foreground block text-sm">
                      {address.street}, {address.city}, {address.state}
                    </span>
                  </span>
                </label>
              ))}
              <label className={option}>
                <input
                  type="radio"
                  name="address"
                  checked={!savedAddress}
                  onChange={() => setAddressId(NEW_ADDRESS)}
                  className="accent-foreground size-4 shrink-0"
                />
                Entregar em outro endereço
              </label>
            </div>
          )}
          {!savedAddress && (
            <div className={addresses.length > 0 ? "mt-5" : undefined}>
              <AddressFields />
              {account && (
                <p className="text-muted-foreground mt-3 text-sm">
                  Este endereço fica salvo na sua conta.
                </p>
              )}
            </div>
          )}
          <p className="mt-8 mb-3">Frete</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {SHIPPING.map((choice) => (
              <label key={choice.id} className={option}>
                <input
                  type="radio"
                  name="shipping"
                  checked={choice.id === shipping.id}
                  onChange={() => setShipping(choice)}
                  className="accent-foreground size-4"
                />
                <span className="flex-1">
                  {choice.label}
                  <span className="text-muted-foreground block text-sm">{choice.days}</span>
                </span>
                <span className="tabular-nums">{formatCents(choice.cents)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-heading mb-4 text-2xl">Nota fiscal</legend>
          {account && (
            <p className="mb-4">
              Em nome de {account.name}, enviada para {account.email}.{" "}
              <Link href="/conta" className="underline underline-offset-4">
                Mudar dados
              </Link>
            </p>
          )}
          <Field
            label="CPF"
            name="cpf"
            inputMode="numeric"
            pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}"
            title="11 números"
            placeholder="000.000.000-00"
            defaultValue={account?.cpf}
            className="sm:max-w-xs"
          />
        </fieldset>

        <fieldset>
          <legend className="font-heading mb-4 text-2xl">Pagamento</legend>
          <div className="grid gap-3">
            {(Object.keys(PAYMENT_METHODS) as PaymentMethod[]).map((method) => (
              <label key={method} className={option}>
                <input
                  type="radio"
                  name="payment"
                  checked={method === payment}
                  onChange={() => setPayment(method)}
                  className="accent-foreground size-4"
                />
                <span>
                  {PAYMENT_METHODS[method]}
                  <span className="text-muted-foreground block text-sm">
                    {PAYMENT_HINT[method]}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside
        aria-label="Resumo do pedido"
        className="bg-muted self-start rounded-2xl p-6 lg:sticky lg:top-24"
      >
        <ul className="space-y-4">
          {lines.map(({ item, product }) => (
            <li key={`${item.slug}-${item.color}-${item.size}`} className="flex gap-3 text-sm">
              <ProductThumb product={product} color={item.color} className="size-14 bg-white" />
              <span className="flex-1">
                {product.name}
                <span className="text-muted-foreground block">
                  {item.color}, {item.size}, {item.quantity} un.
                </span>
              </span>
              <span className="tabular-nums">
                {formatCents(product.priceCents * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-black/15 pt-5 tabular-nums">
          <div className="flex justify-between">
            <dt>Produtos</dt>
            <dd>{formatCents(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Frete</dt>
            <dd>{formatCents(shipping.cents)}</dd>
          </div>
          <div className="flex justify-between pt-2 text-xl font-medium">
            <dt>Total</dt>
            <dd>{formatCents(subtotal + shipping.cents)}</dd>
          </div>
        </dl>

        {issues.length > 0 && (
          <div role="alert" className="mt-5 rounded-xl bg-white p-4 text-sm">
            <p className="font-semibold">O estoque mudou enquanto você comprava.</p>
            <ul className="mt-2 space-y-1">
              {issues.map(({ item, available }) => (
                <li key={`${item.slug}-${item.color}-${item.size}`}>
                  {products.find(({ slug }) => slug === item.slug)?.name}, {item.size}:{" "}
                  {available === 0 ? "esgotado" : `restam ${available}`}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setIssues([]);
                setCartOpen(true);
              }}
              className="mt-3 underline underline-offset-4"
            >
              Ajustar carrinho
            </button>
          </div>
        )}

        <button
          type="submit"
          className="bg-foreground mt-6 w-full rounded-full py-4 font-medium text-white hover:opacity-85"
        >
          Confirmar pedido
        </button>
      </aside>
    </form>
  );
}
