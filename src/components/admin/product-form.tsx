"use client";

import { useState } from "react";

import { PRODUCT_TYPES, SIZES, stockKey, type ProductType } from "@/lib/catalog";
import { COLORS } from "@/mocks/products";
import { useShop } from "@/stores/shop";

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function ProductForm({ onClose }: { onClose: () => void }) {
  const products = useShop((shop) => shop.products);
  const addProduct = useShop((shop) => shop.addProduct);
  const [type, setType] = useState<ProductType>("blusa");
  const [error, setError] = useState("");

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();

    const slug = slugify(text("name"));
    if (!slug) return setError("Digite um nome com letras ou números.");
    if (products.some((product) => product.slug === slug))
      return setError("Já existe um produto com esse nome.");

    const color = COLORS[text("color") as keyof typeof COLORS];
    addProduct({
      slug,
      name: text("name"),
      type,
      line: text("line"),
      description: text("description"),
      priceCents: Math.round(Number(text("price")) * 100),
      colors: [color],
      sizes: SIZES,
      stock: Object.fromEntries(
        SIZES.map((size) => [stockKey(color.name, size), Number(text(`stock-${size}`))]),
      ),
      active: true,
      isNew: true,
      sold: 0,
    });
    onClose();
  };

  const field = "h-11 w-full rounded-lg border border-black/25 bg-white px-3";
  const label = "mb-1 block text-sm";

  return (
    <form onSubmit={submit} className="mt-6 rounded-xl bg-white p-5">
      <h2 className="font-semibold">Novo produto</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2">
          <span className={label}>Nome</span>
          <input name="name" required maxLength={80} className={field} />
        </label>
        <label>
          <span className={label}>Categoria</span>
          <select
            value={type}
            onChange={(event) => setType(event.target.value as ProductType)}
            className={field}
          >
            {Object.entries(PRODUCT_TYPES).map(([value, name]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Linha</span>
          <input name="line" required placeholder="Dry Fit" className={field} />
        </label>
        <label>
          <span className={label}>Preço (R$)</span>
          <input name="price" type="number" min="0.01" step="0.01" required className={field} />
        </label>
        <label>
          <span className={label}>Cor</span>
          <select name="color" className={field}>
            {Object.entries(COLORS).map(([value, { name }]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2 lg:col-span-4">
          <span className={label}>Descrição</span>
          <textarea name="description" required rows={3} className={`${field} h-auto py-2`} />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className={label}>Estoque por tamanho</legend>
        <div className="flex flex-wrap gap-3">
          {SIZES.map((size) => (
            <label key={size} className="text-center text-sm">
              {size}
              <input
                name={`stock-${size}`}
                type="number"
                min={0}
                step={1}
                defaultValue={0}
                required
                className="mt-1 block h-11 w-20 rounded-lg border border-black/25 text-center"
              />
            </label>
          ))}
        </div>
      </fieldset>
      <p className="text-muted-foreground mt-4 text-sm">
        No esboço, a imagem é o desenho da categoria. O envio de fotos entra com o back.
      </p>
      {error && (
        <p role="alert" className="mt-3 font-semibold">
          {error}
        </p>
      )}
      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="bg-foreground h-11 rounded-lg px-5 font-medium text-white hover:opacity-85"
        >
          Colocar no ar
        </button>
        <button type="button" onClick={onClose} className="h-11 rounded-lg px-4">
          Cancelar
        </button>
      </div>
    </form>
  );
}
