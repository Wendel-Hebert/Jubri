import { SIZES, stockKey, type Color, type Product } from "@/lib/catalog";

export const COLORS = {
  preto: { name: "Preto", hex: "#2b2728" },
  branco: { name: "Branco", hex: "#f1f1ef" },
  grafite: { name: "Grafite", hex: "#66696e" },
  vinho: { name: "Vinho", hex: "#742138" },
  petroleo: { name: "Petróleo", hex: "#1f5a64" },
  azul: { name: "Azul", hex: "#345a9c" },
  verde: { name: "Verde", hex: "#55705b" },
  rosa: { name: "Rosa", hex: "#cf93a2" },
  bege: { name: "Bege", hex: "#d3c3b9" },
  coral: { name: "Coral", hex: "#d95b43" },
} satisfies Record<string, Color>;

type Sample = Omit<Product, "sizes" | "stock" | "active" | "isNew" | "colors"> & {
  colors: (keyof typeof COLORS)[];
  /** Units per size, in size order. Repeated for every color. */
  units: number[];
  isNew?: boolean;
};

const sample = ({ units, colors, isNew = false, ...rest }: Sample): Product => {
  const palette = colors.map((key) => COLORS[key]);
  return {
    ...rest,
    isNew,
    active: true,
    sizes: SIZES,
    colors: palette,
    stock: Object.fromEntries(
      palette.flatMap((color) => SIZES.map((size, i) => [stockKey(color.name, size), units[i]])),
    ),
  };
};

// Made-up products for the visual sketch. The store's real catalog replaces them.
export const PRODUCTS: Product[] = [
  sample({
    slug: "camiseta-dry-treino",
    name: "Camiseta Dry Treino",
    type: "blusa",
    line: "Dry Fit",
    description:
      "Tecido leve que seca rápido e não gruda no corpo. Gola reforçada e barra reta, para usar por dentro ou por fora.",
    priceCents: 8990,
    colors: ["petroleo", "preto", "branco"],
    units: [8, 12, 9, 4],
    isNew: true,
    sold: 184,
  }),
  sample({
    slug: "blusa-dry-leve",
    name: "Blusa Dry Leve",
    type: "blusa",
    line: "Dry Fit",
    description: "Caimento solto e malha fina, para treinos longos e dias quentes.",
    priceCents: 7990,
    colors: ["rosa", "branco", "preto"],
    units: [6, 10, 0, 3],
    isNew: true,
    sold: 142,
  }),
  sample({
    slug: "camiseta-algodao-peso",
    name: "Camiseta Algodão Peso",
    type: "blusa",
    line: "Algodão",
    description: "Algodão encorpado com corte amplo. Para o treino de força e para depois dele.",
    priceCents: 9990,
    colors: ["grafite", "vinho"],
    units: [5, 7, 7, 2],
    sold: 96,
  }),
  sample({
    slug: "legging-sustenta",
    name: "Legging Sustenta",
    type: "calca",
    line: "Compressão",
    description: "Cós alto e compressão média. Não marca, não desce e não fica transparente.",
    priceCents: 14990,
    colors: ["vinho", "preto", "petroleo"],
    units: [7, 14, 11, 5],
    sold: 231,
  }),
  sample({
    slug: "calca-jogger-ritmo",
    name: "Calça Jogger Ritmo",
    type: "calca",
    line: "Moletom",
    description: "Moletom leve com punho na barra e bolsos fundos. Para chegar e sair do treino.",
    priceCents: 15990,
    colors: ["grafite", "preto"],
    units: [3, 6, 6, 0],
    sold: 77,
  }),
  sample({
    slug: "short-dry-corrida",
    name: "Short Dry Corrida",
    type: "short",
    line: "Dry Fit",
    description: "Curto na medida, com abertura lateral para a passada e cordão interno.",
    priceCents: 8490,
    colors: ["preto", "azul", "coral"],
    units: [9, 13, 8, 6],
    sold: 168,
  }),
  sample({
    slug: "short-saia-pace",
    name: "Short Pace",
    type: "short",
    line: "Compressão",
    description: "Compressão leve por dentro e tecido solto por fora. Bolso para o celular.",
    priceCents: 9490,
    colors: ["verde", "preto"],
    units: [4, 2, 3, 1],
    isNew: true,
    sold: 88,
  }),
  sample({
    slug: "top-firme",
    name: "Top Firme",
    type: "top",
    line: "Compressão",
    description: "Alta sustentação para corrida e salto. Alças largas e bojo removível.",
    priceCents: 7490,
    colors: ["petroleo", "preto", "coral"],
    units: [8, 11, 6, 2],
    sold: 203,
  }),
  sample({
    slug: "top-dry-alca",
    name: "Top Dry Alça",
    type: "top",
    line: "Dry Fit",
    description: "Sustentação leve para musculação, yoga e pilates.",
    priceCents: 6490,
    colors: ["branco", "rosa"],
    units: [0, 0, 0, 0],
    sold: 119,
  }),
];
