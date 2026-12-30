"use client";

import { useState } from "react";

import type { Address } from "@/lib/account";
import { currentAccount, useShop } from "@/stores/shop";

import { AddressFields, readAddress } from "./address-fields";
import { Field, formText, primaryButton } from "./field";

export function AddressBook() {
  const account = useShop(currentAccount);
  const updateAccount = useShop((shop) => shop.updateAccount);
  /** The address being edited, or "new". */
  const [editing, setEditing] = useState<Address | "new">();
  if (!account) return null;

  const { addresses } = account;
  const save = (next: Address[]) => updateAccount({ addresses: next });

  if (editing) {
    const current = editing === "new" ? undefined : editing;
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const address: Address = {
            id: current?.id ?? crypto.randomUUID(),
            label: formText(data, "label"),
            ...readAddress(data),
          };
          save(
            current
              ? addresses.map((each) => (each.id === current.id ? address : each))
              : [...addresses, address],
          );
          setEditing(undefined);
        }}
        className="max-w-2xl space-y-4"
      >
        <h1 className="font-heading text-3xl sm:text-4xl">
          {current ? "Editar endereço" : "Novo endereço"}
        </h1>
        <Field
          label="Nome do endereço"
          name="label"
          placeholder="Casa"
          defaultValue={current?.label}
        />
        <AddressFields address={current} />
        <div className="flex gap-3 pt-2">
          <button type="submit" className={primaryButton}>
            Salvar endereço
          </button>
          <button type="button" onClick={() => setEditing(undefined)} className="h-12 px-4">
            Cancelar
          </button>
        </div>
      </form>
    );
  }

  const action = "py-2 text-sm underline underline-offset-4";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl sm:text-4xl">Endereços</h1>
        <button type="button" onClick={() => setEditing("new")} className={primaryButton}>
          Adicionar endereço
        </button>
      </div>
      {addresses.length === 0 && (
        <p className="mt-6">Nenhum endereço salvo. Ele também é salvo na primeira compra.</p>
      )}
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {addresses.map((address, i) => (
          <li key={address.id} className="rounded-2xl border border-black/15 p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-medium">{address.label}</h2>
              {i === 0 && (
                <span className="bg-muted rounded-full px-3 py-1 text-sm">Principal</span>
              )}
            </div>
            <address className="mt-2 leading-relaxed not-italic">
              {address.street}
              <br />
              {address.city}, {address.state}
              <br />
              CEP {address.cep}
            </address>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <button type="button" className={action} onClick={() => setEditing(address)}>
                Editar
              </button>
              {i > 0 && (
                <button
                  type="button"
                  className={action}
                  onClick={() =>
                    save([address, ...addresses.filter((each) => each.id !== address.id)])
                  }
                >
                  Tornar principal
                </button>
              )}
              <button
                type="button"
                className={action}
                onClick={() => save(addresses.filter((each) => each.id !== address.id))}
              >
                Remover
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
