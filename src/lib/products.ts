import type { StaticImageData } from "next/image";

import haven25kCard from "@/assets/products/haven25k-card.webp";
import haven25kHero from "@/assets/products/haven25k-hero.webp";
import jnrCard from "@/assets/products/jnr-card.webp";
import jnrHero from "@/assets/products/jnr-hero.webp";
import jnrWide from "@/assets/products/jnr-wide.webp";
import lavieCard from "@/assets/products/lavie-card.webp";
import lavieHero from "@/assets/products/lavie-hero.webp";
import love66Card from "@/assets/products/love66-card.webp";
import love66Hero from "@/assets/products/love66-hero.webp";
import northCard from "@/assets/products/north-card.webp";
import northHero from "@/assets/products/north-hero.webp";

export type ProductType = "Écran intégré" | "Classique";

export type Product = {
  id: string;
  brand: string;
  name: string;
  description: string;
  /** Prix unitaire en FCFA */
  price: number;
  type: ProductType;
  badge: string;
  alt: string;
  images: {
    card: StaticImageData;
    hero: StaticImageData;
    /** Cadrage panoramique, pour la carte mise en avant du catalogue */
    wide?: StaticImageData;
  };
};

export const PRODUCTS: readonly Product[] = [
  {
    id: "jnr-falcon-x",
    brand: "JNR",
    name: "JNR Falcon X",
    description: "Format généreux, plusieurs saveurs",
    price: 10_000,
    type: "Écran intégré",
    badge: "Best-seller",
    alt: "Cigarettes électroniques JNR Falcon X aux motifs de faucons colorés",
    images: { card: jnrCard, hero: jnrHero, wide: jnrWide },
  },
  {
    id: "la-vie-torch",
    brand: "La Vie",
    name: "La Vie Torch",
    description: "Format compact, coloris variés",
    price: 8_000,
    type: "Classique",
    badge: "Élégant",
    alt: "Cigarettes électroniques La Vie Torch noires à embouts colorés",
    images: { card: lavieCard, hero: lavieHero },
  },
  {
    id: "north",
    brand: "North",
    name: "North",
    description: "Design graphique, plusieurs goûts",
    price: 12_000,
    type: "Classique",
    badge: "À découvrir",
    alt: "Cigarettes électroniques North noires à motifs marbrés",
    images: { card: northCard, hero: northHero },
  },
  {
    id: "haven-25k",
    brand: "Haven",
    name: "Haven 25K",
    description: "Écran digital, coloris variés",
    price: 12_000,
    type: "Écran intégré",
    badge: "Écran intégré",
    alt: "Cigarette électronique Haven 25K verte et bleue, vue de face avec son écran et de dos",
    images: { card: haven25kCard, hero: haven25kHero },
  },
  {
    id: "haven-love-66",
    brand: "Haven",
    name: "Haven Love 66",
    description: "Format poche, coloris variés",
    price: 10_000,
    type: "Écran intégré",
    badge: "Nouveau",
    alt: "Cigarettes électroniques Haven Love 66 blanches à embouts colorés",
    images: { card: love66Card, hero: love66Hero },
  },
];

export const BRANDS = [...new Set(PRODUCTS.map((product) => product.brand))];
export const TYPES = [...new Set(PRODUCTS.map((product) => product.type))];

const PRODUCTS_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));

export const findProduct = (id: string) => PRODUCTS_BY_ID.get(id);

export type Filter =
  | { kind: "all" }
  | { kind: "brand"; value: string }
  | { kind: "type"; value: ProductType };

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const matchesFilter = (product: Product, filter: Filter) => {
  if (filter.kind === "brand") return product.brand === filter.value;
  if (filter.kind === "type") return product.type === filter.value;
  return true;
};

/** Chaque mot saisi doit apparaître dans la fiche, sans tenir compte des accents. */
export const searchProducts = (query: string, filter: Filter) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return PRODUCTS.filter((product) => {
    if (!matchesFilter(product, filter)) return false;
    const haystack = normalize(
      [product.brand, product.name, product.description, product.type].join(" "),
    );
    return words.every((word) => haystack.includes(word));
  });
};
