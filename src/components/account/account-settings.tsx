"use client";

import { useState } from "react";

import { currentAccount, useShop } from "@/stores/shop";

import { Field, formText, primaryButton } from "./field";

const NOTICES = [
  {
    key: "notifyOrders",
    label: "Atualizações dos pedidos",
    text: "E-mail quando o pedido for pago, enviado e entregue.",
  },
  {
    key: "notifyOffers",
    label: "Novidades e ofertas",
    text: "E-mail com lançamentos e cupons.",
  },
] as const;

function PasswordForm() {
  const [message, setMessage] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        if (formText(data, "next") !== formText(data, "repeat"))
          return setMessage("As duas senhas novas estão diferentes.");
        form.reset();
        setMessage("Tudo certo no formulário. No esboço, nenhuma senha é guardada.");
      }}
      className="mt-4 grid gap-4 sm:grid-cols-2"
    >
      <Field
        label="Senha atual"
        name="current"
        type="password"
        autoComplete="off"
        className="sm:col-span-2"
      />
      <Field
        label="Senha nova (mínimo de 8 caracteres)"
        name="next"
        type="password"
        autoComplete="off"
        minLength={8}
      />
      <Field
        label="Repita a senha nova"
        name="repeat"
        type="password"
        autoComplete="off"
        minLength={8}
      />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className={primaryButton}>
          Trocar senha
        </button>
        <p role="status">{message}</p>
      </div>
    </form>
  );
}

export function AccountSettings() {
  const account = useShop(currentAccount);
  const updateAccount = useShop((shop) => shop.updateAccount);
  const deleteAccount = useShop((shop) => shop.deleteAccount);
  const [confirming, setConfirming] = useState(false);
  if (!account) return null;

  return (
    <div className="max-w-2xl space-y-12">
      <section>
        <h1 className="font-heading text-3xl sm:text-4xl">Configurações</h1>
        <h2 className="mt-6 text-lg font-medium">Avisos</h2>
        <div className="mt-2 divide-y divide-black/10">
          {NOTICES.map(({ key, label, text }) => (
            <button
              key={key}
              type="button"
              role="switch"
              aria-checked={account[key]}
              onClick={() => updateAccount({ [key]: !account[key] })}
              className="group flex w-full items-center justify-between gap-6 py-4 text-left"
            >
              <span>
                {label}
                <span className="text-muted-foreground block text-sm">{text}</span>
              </span>
              <span className="group-aria-checked:bg-foreground bg-sand-deep flex h-7 w-12 shrink-0 rounded-full p-0.5 transition-colors">
                <span className="size-6 rounded-full bg-white transition-transform group-aria-checked:translate-x-5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-medium">Senha</h2>
        <PasswordForm />
      </section>

      <section>
        <h2 className="text-lg font-medium">Excluir conta</h2>
        <p className="mt-2">
          Apaga seus dados e endereços. Os pedidos já feitos ficam guardados por causa da nota
          fiscal.
        </p>
        {confirming ? (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={deleteAccount}
              className="bg-foreground h-12 rounded-full px-7 font-medium text-white hover:opacity-85"
            >
              Excluir de vez
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="h-12 px-4">
              Manter conta
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="mt-3 py-2 underline underline-offset-4"
          >
            Quero excluir minha conta
          </button>
        )}
      </section>
    </div>
  );
}
