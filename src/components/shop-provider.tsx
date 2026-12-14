"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { addToCart } from "@/lib/cart-store";
import type { Filter, Product } from "@/lib/products";

import { CartDialog } from "./cart-dialog";
import { Footer } from "./footer";
import { Header } from "./header";
import { Toast, type ToastMessage } from "./toast";
import { WhatsAppButton } from "./whatsapp-button";

const TOAST_DURATION = 4000;

type Shop = {
  query: string;
  setQuery: (query: string) => void;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  openCart: () => void;
  add: (product: Product) => void;
};

const ShopContext = createContext<Shop | null>(null);

export const useShop = () => {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop doit être utilisé dans ShopProvider");
  return shop;
};

export const ShopProvider = ({ children }: { children: React.ReactNode }) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>({ kind: "all" });
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const cartRef = useRef<HTMLDialogElement>(null);

  const openCart = useCallback(() => {
    setToast(null);
    cartRef.current?.showModal();
  }, []);

  const add = useCallback((product: Product) => {
    addToCart(product.id);
    setToast((previous) => ({ id: (previous?.id ?? 0) + 1, productName: product.name }));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast]);

  const shop = useMemo(
    () => ({ query, setQuery, filter, setFilter, openCart, add }),
    [query, filter, openCart, add],
  );

  return (
    <ShopContext value={shop}>
      <Header />
      {children}
      <Footer />
      <WhatsAppButton />
      <Toast message={toast} onOpenCart={openCart} />
      <CartDialog ref={cartRef} />
    </ShopContext>
  );
};
