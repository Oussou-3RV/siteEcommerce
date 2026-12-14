"use client";

import { Info, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import {
  type CartItem,
  MAX_QUANTITY,
  removeFromCart,
  setQuantity,
  useCart,
} from "@/lib/cart-store";
import { formatPrice, pluralize } from "@/lib/format";
import { orderLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./whatsapp-icon";

const stepButton =
  "flex size-11 items-center justify-center rounded-xl text-cream transition-colors hover:bg-raised disabled:pointer-events-none disabled:text-line-strong";

const CartLine = ({ item, onRemove }: { item: CartItem; onRemove: () => void }) => {
  const { product, quantity } = item;

  return (
    <li className="flex gap-4 py-4">
      <Image
        src={product.images.card}
        alt=""
        sizes="88px"
        className="size-16 shrink-0 rounded-2xl min-[360px]:size-22 bg-raised object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="leading-snug font-bold">{product.name}</h3>
            <p className="text-sm text-mist tabular-nums">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Retirer ${product.name} du panier`}
            className="-mt-2 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-xl text-sage transition-colors hover:bg-raised hover:text-cream"
          >
            <Trash2 aria-hidden="true" className="size-4.5" />
          </button>
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <div
            role="group"
            aria-label={`Quantité de ${product.name}`}
            className="flex items-center rounded-[14px] border border-line"
          >
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Diminuer la quantité"
              className={stepButton}
            >
              <Minus aria-hidden="true" className="size-4" />
            </button>
            <span role="status" className="min-w-7 text-center font-semibold tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity + 1)}
              disabled={quantity >= MAX_QUANTITY}
              aria-label="Augmenter la quantité"
              className={stepButton}
            >
              <Plus aria-hidden="true" className="size-4" />
            </button>
          </div>
          <p className="font-display font-bold whitespace-nowrap tabular-nums">
            {formatPrice(product.price * quantity)}
          </p>
        </div>
      </div>
    </li>
  );
};

const EmptyCart = ({ onClose }: { onClose: () => void }) => {
  const showCatalogue = () => {
    onClose();
    document.getElementById("catalogue")?.scrollIntoView();
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <ShoppingBag aria-hidden="true" className="size-10 text-lime" strokeWidth={1.5} />
      <p className="mt-5 font-display text-xl font-bold tracking-tight">Ton panier est vide</p>
      <p className="mt-2 max-w-[32ch] text-mist">
        Ajoute un modèle avec le bouton plus, il apparaîtra ici.
      </p>
      <button
        type="button"
        onClick={showCatalogue}
        className="mt-6 h-12 rounded-2xl bg-lime px-6 font-semibold text-ink transition-[background-color,transform] duration-200 hover:bg-lime-bright active:scale-[0.97]"
      >
        Voir les modèles
      </button>
    </div>
  );
};

export const CartDialog = ({ ref }: { ref: React.RefObject<HTMLDialogElement | null> }) => {
  const { items, count, total } = useCart();
  const titleRef = useRef<HTMLHeadingElement>(null);

  const close = () => ref.current?.close();

  const remove = (productId: string) => {
    removeFromCart(productId);
    // Le bouton cliqué disparaît : on garde le focus dans le panier.
    titleRef.current?.focus();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="titre-panier"
      onClick={(event) => event.target === event.currentTarget && close()}
      className="cart-dialog overflow-hidden border border-line bg-panel text-cream"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line py-4 pr-4 pl-5 sm:pl-6">
          <h2
            ref={titleRef}
            id="titre-panier"
            tabIndex={-1}
            className="text-xl font-extrabold tracking-tight outline-none"
          >
            Ton panier
            {count > 0 && (
              <span className="ml-2.5 font-sans text-[0.9375rem] font-normal tracking-normal text-mist">
                {pluralize(count, "article", "articles")}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fermer le panier"
            className="flex size-11 items-center justify-center rounded-[14px] border border-line bg-surface transition-colors hover:border-line-strong hover:bg-raised"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <EmptyCart onClose={close} />
        ) : (
          <>
            <ul className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-5 sm:px-6">
              {items.map((item) => (
                <CartLine
                  key={item.product.id}
                  item={item}
                  onRemove={() => remove(item.product.id)}
                />
              ))}
            </ul>
            <div className="border-t border-line bg-surface px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold">Total estimé</p>
                <p
                  role="status"
                  className="font-display text-2xl font-extrabold tracking-tight tabular-nums"
                >
                  {formatPrice(total)}
                </p>
              </div>
              <p className="mt-3 flex gap-2.5 text-sm leading-relaxed text-mist">
                <Info aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-lime" />
                Disponibilité, livraison, frais et montant final à confirmer avec le vendeur.
              </p>
              <a
                href={orderLink(items, total)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-14 items-center justify-center gap-3 rounded-2xl bg-lime px-3 font-semibold whitespace-nowrap text-ink transition-[background-color,transform] duration-200 ease-out-quint hover:bg-lime-bright active:scale-[0.98]"
              >
                <WhatsAppIcon className="size-5.5" />
                Commander sur WhatsApp
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};
