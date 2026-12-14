"use client";

import { Search, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { useCart } from "@/lib/cart-store";
import { pluralize } from "@/lib/format";

import { Logo } from "./logo";
import { SearchField } from "./search-field";
import { useShop } from "./shop-provider";

export const CATALOGUE_SEARCH_ID = "recherche-catalogue";

export const NAV_LINKS = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#catalogue", label: "Catalogue" },
  { href: "/#infos", label: "Infos" },
];

/** Amène le catalogue à l'écran s'il n'y est pas déjà, sans déplacer le focus. */
const revealCatalogue = () => {
  const catalogue = document.getElementById("catalogue");
  if (!catalogue) return;
  const { top, bottom } = catalogue.getBoundingClientRect();
  const isVisible = top < window.innerHeight / 2 && bottom > window.innerHeight / 2;
  if (!isVisible) catalogue.scrollIntoView();
};

const focusCatalogueSearch = () => {
  const input = document.getElementById(CATALOGUE_SEARCH_ID);
  input?.focus({ preventScroll: true });
  document.getElementById("catalogue")?.scrollIntoView();
};

const iconButton =
  "flex h-11 items-center justify-center rounded-[14px] border border-line bg-surface transition-[background-color,border-color,transform] duration-200 ease-out-quint hover:border-line-strong hover:bg-raised active:scale-95";

const CartButton = () => {
  const { openCart } = useShop();
  const { count } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-haspopup="dialog"
      aria-label={`Ouvrir le panier, ${count === 0 ? "vide" : pluralize(count, "article", "articles")}`}
      className={`${iconButton} gap-2 px-3 md:px-3.5`}
    >
      <ShoppingBag aria-hidden="true" className="size-5" />
      <span
        key={count}
        aria-hidden="true"
        className={`flex h-5.5 min-w-5.5 items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
          count > 0 ? "animate-pop bg-lime text-ink" : "bg-raised text-mist"
        }`}
      >
        {count}
      </span>
    </button>
  );
};

export const Header = () => (
  <>
    <a
      href="#contenu"
      className="fixed top-3 left-4 z-50 -translate-y-20 rounded-xl bg-lime px-4 py-3 font-semibold text-ink focus-visible:translate-y-0"
    >
      Aller au contenu
    </a>
    <p className="bg-moss px-4 py-2 text-center text-[0.8125rem] leading-snug text-cream">
      <span className="max-sm:block">Livraison à confirmer selon ta zone</span>
      <span aria-hidden="true" className="mx-2 max-sm:hidden">
        ·
      </span>
      <span className="max-sm:block">Paiement à la réception</span>
    </p>
    <header className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur-md">
      <div className="shell flex h-17 items-center justify-between gap-4 md:h-19">
        <Link href="/#accueil" aria-label="ODS, OD Services : accueil" className="rounded-xl">
          <Logo />
        </Link>
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex h-11 items-center rounded-xl px-4 text-[0.9375rem] text-mist transition-colors hover:text-lime"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <SearchField
            id="recherche-entete"
            onSearch={revealCatalogue}
            className="hidden w-52 lg:block"
          />
          <button
            type="button"
            onClick={focusCatalogueSearch}
            aria-label="Rechercher un modèle"
            className={`${iconButton} w-11 lg:hidden`}
          >
            <Search aria-hidden="true" className="size-5" />
          </button>
          <CartButton />
        </div>
      </div>
    </header>
  </>
);
