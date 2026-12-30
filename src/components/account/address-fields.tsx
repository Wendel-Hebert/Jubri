import type { AddressData } from "@/lib/account";

import { Field, formText } from "./field";

export function AddressFields({ address }: { address?: AddressData }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field
        label="CEP"
        name="cep"
        inputMode="numeric"
        pattern="\d{5}-?\d{3}"
        title="8 números, como 00000-000"
        placeholder="00000-000"
        defaultValue={address?.cep}
      />
      <Field
        label="Rua, número e complemento"
        name="street"
        defaultValue={address?.street}
        className="sm:col-span-2"
      />
      <Field label="Cidade" name="city" defaultValue={address?.city} />
      <Field
        label="Estado (sigla)"
        name="state"
        pattern="[A-Za-z]{2}"
        title="2 letras, como SP"
        maxLength={2}
        defaultValue={address?.state}
      />
    </div>
  );
}

export const readAddress = (data: FormData): AddressData => ({
  cep: formText(data, "cep"),
  street: formText(data, "street"),
  city: formText(data, "city"),
  state: formText(data, "state").toUpperCase(),
});
