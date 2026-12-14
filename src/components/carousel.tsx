"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { formatPrice } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";

const COUNT = PRODUCTS.length;
const SWIPE_THRESHOLD = 48;

/** Position d'une photo par rapport à celle affichée, en bouclant par le chemin le plus court. */
const offsetFrom = (slide: number, active: number) => {
  const forward = (slide - active + COUNT) % COUNT;
  return forward > COUNT / 2 ? forward - COUNT : forward;
};

const controlButton =
  "flex size-11 items-center justify-center rounded-[14px] border border-line bg-surface transition-[background-color,border-color,transform] duration-200 ease-out-quint hover:border-line-strong hover:bg-raised active:scale-95";

export const Carousel = () => {
  const [{ active, previous }, setPosition] = useState({ active: 0, previous: 0 });
  const [isStopped, setIsStopped] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const dragStart = useRef(0);

  const product = PRODUCTS[active];

  const goTo = (target: number) =>
    setPosition((current) => ({ active: (target + COUNT) % COUNT, previous: current.active }));
  const showPrevious = () => goTo(active - 1);
  const showNext = () => goTo(active + 1);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = event.clientX;
    setDrag(0);
  };

  const endDrag = () => {
    if (drag === null) return;
    if (drag > SWIPE_THRESHOLD) showPrevious();
    if (drag < -SWIPE_THRESHOLD) showNext();
    setDrag(null);
  };

  const slideStyle = (index: number): React.CSSProperties => {
    const offset = offsetFrom(index, active);
    // Une photo qui change de côté en bouclant ne doit pas traverser l'écran.
    const isWrapping = Math.abs(offset - offsetFrom(index, previous)) > COUNT / 2;
    return {
      transform: `translateX(calc(${offset * 100}% + ${drag ?? 0}px))`,
      visibility: Math.abs(offset) > 1 ? "hidden" : "visible",
      transition: isWrapping || drag !== null ? "none" : undefined,
    };
  };

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Les modèles en photo"
      className="overflow-hidden rounded-[20px] border border-line bg-ink lg:rounded-[24px]"
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setIsHeld(true)}
      onBlur={() => setIsHeld(false)}
    >
      <div
        className="relative aspect-[6/5] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={(event) => drag !== null && setDrag(event.clientX - dragStart.current)}
        onPointerUp={endDrag}
        onPointerCancel={() => setDrag(null)}
      >
        {PRODUCTS.map((slide, index) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="photo"
            aria-label={`${index + 1} sur ${COUNT}`}
            aria-hidden={index !== active}
            className="carousel-slide absolute inset-0 bg-raised"
            style={slideStyle(index)}
          >
            <Image
              src={slide.images.hero}
              alt={slide.alt}
              fill
              sizes="(min-width: 1216px) 600px, (min-width: 768px) 50vw, 95vw"
              quality={88}
              placeholder="blur"
              decoding={index === 0 ? "sync" : "async"}
              // Les photos voisines se chargent d'avance, les autres attendent leur tour.
              loading={Math.abs(offsetFrom(index, active)) > 1 ? "lazy" : "eager"}
              draggable={false}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="flex gap-1.5 px-4 pt-2 sm:px-5">
        {PRODUCTS.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Afficher ${slide.name}`}
            aria-current={index === active}
            className="group flex h-7 flex-1 items-center"
          >
            <span className="h-1 w-full overflow-hidden rounded-full bg-line-strong transition-colors group-hover:bg-sage">
              {index === active && (
                <span
                  key={active}
                  data-paused={isStopped || isHeld || drag !== null}
                  onAnimationEnd={showNext}
                  className="carousel-progress block h-full rounded-full bg-lime"
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 px-4 pt-1 pb-4 sm:px-5 sm:pb-5">
        <p aria-live={isStopped || isHeld ? "polite" : "off"} className="min-w-0">
          <span className="block truncate font-display text-lg font-bold tracking-tight">
            {product.name}
          </span>
          <span className="block text-[0.9375rem] font-semibold text-lime tabular-nums">
            {formatPrice(product.price)}
          </span>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setIsStopped((stopped) => !stopped)}
            aria-label={isStopped ? "Reprendre le défilement" : "Mettre le défilement en pause"}
            className={`${controlButton} motion-reduce:hidden`}
          >
            {isStopped ? (
              <Play aria-hidden="true" className="size-4.5" />
            ) : (
              <Pause aria-hidden="true" className="size-4.5" />
            )}
          </button>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Photo précédente"
            className={controlButton}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Photo suivante"
            className={controlButton}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
