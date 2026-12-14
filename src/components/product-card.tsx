"use client";

import { Plus } from "lucide-react";
import Image from "next/image";

import { MAX_QUANTITY, useCart } from "@/lib/cart-store";
import { formatAmount, pluralize } from "@/lib/format";
import type { Product } from "@/lib/products";

import { useShop } from "./shop-provider";

type ProductCardProps = {
  product: Product;
  /** Carte large, sur deux colonnes */
  isFeatured: boolean;
};

const AddButton = ({ product }: { product: Product }) => {
  const { add } = useShop();
  const quantity = useCart().quantityOf(product.id);
  const inCart = quantity > 0 ? `, ${pluralize(quantity, "déjà ajouté", "déjà ajoutés")}` : "";

  return (
    <button
      type="button"
      onClick={() => add(product)}
      disabled={quantity >= MAX_QUANTITY}
      aria-label={`Ajouter ${product.name} au panier${inCart}`}
      className="relative flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-moss text-lime transition-[background-color,color,transform] duration-200 ease-out-quint hover:bg-lime hover:text-ink active:scale-90 disabled:pointer-events-none disabled:opacity-50 sm:size-12"
    >
      <Plus aria-hidden="true" className="size-5" strokeWidth={2.5} />
      {quantity > 0 && (
        <span
          key={quantity}
          aria-hidden="true"
          className="absolute -top-2 -right-2 flex h-5.5 min-w-5.5 animate-pop items-center justify-center rounded-full bg-lime px-1.5 text-xs font-bold text-ink tabular-nums ring-3 ring-surface"
        >
          {quantity}
        </span>
      )}
    </button>
  );
};

export const ProductCard = ({ product, isFeatured }: ProductCardProps) => {
  const image = (isFeatured && product.images.wide) || product.images.card;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface transition-colors duration-300 hover:border-line-strong sm:rounded-[24px]">
      <div
        className={`relative overflow-hidden bg-raised ${
          isFeatured ? "aspect-[16/10] sm:aspect-[2.06]" : "aspect-square"
        }`}
      >
        <Image
          key={image.src}
          src={image}
          alt={product.alt}
          fill
          sizes={
            isFeatured
              ? "(min-width: 1216px) 776px, (min-width: 1024px) 64vw, 94vw"
              : "(min-width: 1216px) 378px, (min-width: 1024px) 31vw, 47vw"
          }
          quality={88}
          placeholder="blur"
          className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-lime sm:top-3.5 sm:left-3.5 sm:px-3 sm:py-1.5">
          {product.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[0.8125rem] text-sage">{product.brand}</p>
        <h3 className="mt-0.5 text-[1.0625rem] leading-snug font-bold tracking-tight sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-1 text-[0.8125rem] leading-snug text-pretty text-mist sm:text-[0.9375rem]">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p
            className={`flex font-display sm:flex-row sm:items-baseline sm:gap-1.5 ${
              isFeatured ? "items-baseline gap-1.5" : "flex-col"
            }`}
          >
            <span className="text-lg font-extrabold tracking-tight whitespace-nowrap tabular-nums sm:text-2xl">
              {formatAmount(product.price)}
            </span>
            <span className="text-xs font-medium text-mist sm:text-sm">FCFA</span>
          </p>
          <AddButton product={product} />
        </div>
      </div>
    </article>
  );
};
