"use client";

import { useState } from "react";

import { currentAccount, useShop } from "@/stores/shop";

import { Field, formText, primaryButton } from "./field";

export function ProfileForm() {
  const account = useShop(currentAccount);
  const updateAccount = useShop((shop) => shop.updateAccount);
  const [message, setMessage] = useState("");
  if (!account) return null;

  return (
    <form
      onChange={() => setMessage("")}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const saved = updateAccount({
          name: formText(data, "name"),
          email: formText(data, "email"),
          phone: formText(data, "phone"),
          cpf: formText(data, "cpf"),
        });
        setMessage(saved ? "Dados salvos." : "Esse e-mail já é de outra conta.");
      }}
      className="max-w-2xl"
    >
      <h1 className="font-heading text-3xl sm:text-4xl">Meus dados</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field
          label="Nome completo"
          name="name"
          pattern=".*\S.*"
          title="Digite seu nome"
          defaultValue={account.name}
          className="sm:col-span-2"
        />
        <Field label="E-mail" name="email" type="email" defaultValue={account.email} />
        <Field
          label="Celular (opcional)"
          name="phone"
          type="tel"
          required={false}
          defaultValue={account.phone}
        />
        <Field
          label="CPF (para a nota fiscal)"
          name="cpf"
          inputMode="numeric"
          required={false}
          pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}"
          title="11 números"
          placeholder="000.000.000-00"
          defaultValue={account.cpf}
        />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className={primaryButton}>
          Salvar dados
        </button>
        <p role="status">{message}</p>
      </div>
      <p className="text-muted-foreground mt-6 text-sm">
        No esboço, os dados ficam só neste navegador. Prefira dados de exemplo.
      </p>
    </form>
  );
}
