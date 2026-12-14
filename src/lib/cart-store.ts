import { useMemo, useSyncExternalStore } from "react";

import { findProduct, PRODUCTS, type Product } from "./products";

const STORAGE_KEY = "ods-panier";
export const MAX_QUANTITY = 99;

/** Quantité par identifiant de produit */
type CartLines = Readonly<Record<string, number>>;

export type CartItem = { product: Product; quantity: number };

const EMPTY_CART: CartLines = {};

let lines: CartLines | null = null;
const listeners = new Set<() => void>();

const isValidQuantity = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 1 && Number(value) <= MAX_QUANTITY;

/** Ignore les produits retirés du catalogue et les valeurs corrompues. */
const parseLines = (raw: string | null): CartLines => {
  if (!raw) return EMPTY_CART;
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return EMPTY_CART;
    return Object.fromEntries(
      Object.entries(data).filter(
        ([id, quantity]) => findProduct(id) !== undefined && isValidQuantity(quantity),
      ),
    );
  } catch {
    return EMPTY_CART;
  }
};

const readStorage = () => {
  try {
    return parseLines(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    // Stockage bloqué (navigation privée) : le panier reste en mémoire.
    return EMPTY_CART;
  }
};

const getSnapshot = () => (lines ??= readStorage());
const getServerSnapshot = () => EMPTY_CART;

const notify = () => listeners.forEach((listener) => listener());

const commit = (next: CartLines) => {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Stockage indisponible : le panier reste en mémoire.
  }
  notify();
};

const handleStorage = (event: StorageEvent) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  lines = readStorage();
  notify();
};

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
};

export const setQuantity = (productId: string, quantity: number) => {
  const clamped = Math.min(Math.max(Math.trunc(quantity), 1), MAX_QUANTITY);
  commit({ ...getSnapshot(), [productId]: clamped });
};

export const addToCart = (productId: string) =>
  setQuantity(productId, (getSnapshot()[productId] ?? 0) + 1);

export const removeFromCart = (productId: string) =>
  commit(Object.fromEntries(Object.entries(getSnapshot()).filter(([id]) => id !== productId)));

export const useCart = () => {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return useMemo(() => {
    const items: CartItem[] = PRODUCTS.flatMap((product) => {
      const quantity = current[product.id];
      return quantity ? [{ product, quantity }] : [];
    });
    return {
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      total: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      quantityOf: (productId: string) => current[productId] ?? 0,
    };
  }, [current]);
};
