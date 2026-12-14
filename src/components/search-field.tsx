"use client";

import { Search, X } from "lucide-react";
import { useRef } from "react";

import { useShop } from "./shop-provider";

type SearchFieldProps = {
  id: string;
  className?: string;
  onSearch?: () => void;
};

export const SearchField = ({ id, className = "", onSearch }: SearchFieldProps) => {
  const { query, setQuery } = useShop();
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(event) => {
        event.preventDefault();
        inputRef.current?.blur();
        onSearch?.();
      }}
    >
      <label htmlFor={id} className="sr-only">
        Rechercher un modèle
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-sage"
      />
      <input
        ref={inputRef}
        id={id}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Rechercher…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          onSearch?.();
        }}
        className="h-11 w-full rounded-[14px] border border-line bg-surface pr-11 pl-10.5 text-base caret-lime transition-colors placeholder:text-sage hover:border-line-strong focus-visible:border-lime focus-visible:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={clear}
          aria-label="Effacer la recherche"
          className="absolute top-0 right-0 flex size-11 items-center justify-center rounded-[14px] text-sage transition-colors hover:text-cream"
        >
          <X aria-hidden="true" className="size-4.5" />
        </button>
      )}
    </form>
  );
};
