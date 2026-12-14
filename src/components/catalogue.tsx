"use client";

import { SearchX } from "lucide-react";

import { pluralize } from "@/lib/format";
import { BRANDS, type Filter, searchProducts, TYPES } from "@/lib/products";
import { contactLink } from "@/lib/whatsapp";

import { CATALOGUE_SEARCH_ID } from "./header";
import { ProductCard } from "./product-card";
import { SearchField } from "./search-field";
import { useShop } from "./shop-provider";
import { WhatsAppIcon } from "./whatsapp-icon";

type FilterOption = { label: string; filter: Filter };

const ALL: FilterOption = { label: "Tout voir", filter: { kind: "all" } };

const BRAND_OPTIONS: FilterOption[] = BRANDS.map((brand) => ({
  label: brand,
  filter: { kind: "brand", value: brand },
}));

const TYPE_OPTIONS: FilterOption[] = TYPES.map((type) => ({
  label: type,
  filter: { kind: "type", value: type },
}));

const isSameFilter = (a: Filter, b: Filter) =>
  a.kind === b.kind && ("value" in a ? a.value : null) === ("value" in b ? b.value : null);

const FilterButton = ({ label, filter }: FilterOption) => {
  const { filter: current, setFilter } = useShop();
  const isActive = isSameFilter(current, filter);

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => setFilter(filter)}
      className={`h-11 shrink-0 rounded-full border px-5 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out-quint active:scale-[0.97] ${
        isActive
          ? "border-lime bg-lime text-ink"
          : "border-line bg-surface text-mist hover:border-line-strong hover:text-cream"
      }`}
    >
      {label}
    </button>
  );
};

const FilterGroup = ({ label, options }: { label: string; options: FilterOption[] }) => (
  <div role="group" aria-label={label} className="flex gap-2">
    {options.map((option) => (
      <FilterButton key={option.label} {...option} />
    ))}
  </div>
);

const EmptyResults = () => {
  const { query, setQuery, setFilter } = useShop();

  const reset = () => {
    setQuery("");
    setFilter({ kind: "all" });
  };

  return (
    <div className="flex flex-col items-center rounded-[24px] border border-line bg-panel px-6 py-14 text-center">
      <SearchX aria-hidden="true" className="size-9 text-lime" strokeWidth={1.5} />
      <h3 className="mt-5 text-xl font-bold tracking-tight">
        {query.trim() ? (
          <>
            Aucun modèle pour «&nbsp;<span className="break-all">{query.trim()}</span>&nbsp;»
          </>
        ) : (
          "Aucun modèle dans cette sélection"
        )}
      </h3>
      <p className="mt-2 max-w-[44ch] text-mist">
        Vérifie l’orthographe ou demande directement au vendeur s’il peut te trouver ce modèle.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="h-12 rounded-2xl bg-lime px-5 font-semibold text-ink transition-[background-color,transform] duration-200 hover:bg-lime-bright active:scale-[0.97]"
        >
          Voir tous les modèles
        </button>
        <a
          href={contactLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center gap-2.5 rounded-2xl border border-line-strong px-5 font-semibold transition-colors hover:bg-raised"
        >
          <WhatsAppIcon className="size-5 text-lime" />
          Demander au vendeur
        </a>
      </div>
    </div>
  );
};

export const Catalogue = () => {
  const { query, filter } = useShop();
  const results = searchProducts(query, filter);
  const isFullCatalogue = filter.kind === "all" && query.trim() === "";

  return (
    <section
      id="catalogue"
      aria-labelledby="titre-catalogue"
      className="shell pt-22 md:pt-25"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2
          id="titre-catalogue"
          className="text-[clamp(1.875rem,1.4rem+2vw,2.75rem)] leading-tight font-extrabold tracking-[-0.035em]"
        >
          Trouve ton modèle.
        </h2>
        <p role="status" className="text-[0.9375rem] text-mist">
          {pluralize(results.length, "modèle", "modèles")}
        </p>
      </div>

      <SearchField id={CATALOGUE_SEARCH_ID} className="mt-5 lg:hidden" />

      <div className="-mx-4 mt-3 scrollbar-none overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0 lg:mt-6">
        <div className="flex w-max items-center gap-2 sm:w-auto sm:flex-wrap">
          <FilterButton {...ALL} />
          <FilterGroup label="Filtrer par marque" options={BRAND_OPTIONS} />
          <span aria-hidden="true" className="mx-1.5 h-6 w-px bg-line-strong sm:max-lg:hidden" />
          <FilterGroup label="Filtrer par type" options={TYPE_OPTIONS} />
        </div>
      </div>

      <div className="mt-5 md:mt-7">
        {results.length === 0 ? (
          <EmptyResults />
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {results.map((product) => {
              const isFeatured = isFullCatalogue && product.images.wide !== undefined;
              return (
                <li key={product.id} className={isFeatured ? "col-span-2" : undefined}>
                  <ProductCard product={product} isFeatured={isFeatured} />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};
