"use client";

import { ArrowLeft, ArrowRight, MoveHorizontal, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { formatPrice } from "@/lib/format";
import { PRODUCTS } from "@/lib/products";

const COUNT = PRODUCTS.length;
/** Distance (px) ou vitesse (px/ms) à partir de laquelle la carte part au lieu de revenir. */
const THROW_DISTANCE = 80;
const THROW_SPEED = 0.45;
const MAX_TILT = 14;

type Direction = "left" | "right";

type Deck = {
  active: number;
  /** Carte lancée hors de la pile */
  leaving: { index: number; direction: Direction } | null;
  /** Carte ramenée sur le dessus par « précédent » */
  entering: number | null;
};

type Drag = { startX: number; lastX: number; lastTime: number; speed: number };

/** Rang dans la pile : 0 pour la carte du dessus. */
const depthOf = (index: number, active: number) => (index - active + COUNT) % COUNT;

const STACK_TRANSFORMS = [
  "none",
  "translateY(calc(var(--peek) * -1)) rotate(-1.7deg) scale(0.95)",
  "translateY(calc(var(--peek) * -2.1)) rotate(1.9deg) scale(0.9)",
];
const HIDDEN_TRANSFORM = "translateY(calc(var(--peek) * -1)) scale(0.86)";

const cardStyle = (index: number, { active, leaving }: Deck): React.CSSProperties => {
  if (leaving?.index === index) {
    const side = leaving.direction === "left" ? -1 : 1;
    return {
      transform: `translateX(${side * 125}%) rotate(${side * MAX_TILT}deg)`,
      opacity: 0,
      zIndex: COUNT + 1,
    };
  }
  const depth = depthOf(index, active);
  return {
    // --drag-x et --drag-tilt suivent le doigt sans nouveau rendu React.
    transform:
      depth === 0
        ? "translateX(var(--drag-x, 0px)) rotate(var(--drag-tilt, 0deg))"
        : (STACK_TRANSFORMS[depth] ?? HIDDEN_TRANSFORM),
    opacity: depth < STACK_TRANSFORMS.length ? 1 : 0,
    zIndex: COUNT - depth,
  };
};

const roundButton =
  "flex size-12 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface transition-[background-color,border-color,color,transform] duration-200 ease-out-quint hover:border-lime hover:text-lime active:scale-90";

export const Carousel = () => {
  const [deck, setDeck] = useState<Deck>({ active: 0, leaving: null, entering: null });
  const [isStopped, setIsStopped] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef<Drag | null>(null);
  const topCard = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  const { active, entering } = deck;
  const product = PRODUCTS[active];

  const throwCard = (direction: Direction = "left") =>
    setDeck((current) => ({
      active: (current.active + 1) % COUNT,
      leaving: { index: current.active, direction },
      entering: null,
    }));

  const bringBack = () =>
    setDeck((current) => {
      const previous = (current.active - 1 + COUNT) % COUNT;
      return { active: previous, leaving: null, entering: previous };
    });

  const goTo = (index: number) => {
    if (index === active) return;
    setDeck({ active: index, leaving: { index: active, direction: "left" }, entering: null });
  };

  const moveCursor = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !cursor.current) return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    cursor.current.style.translate = `${event.clientX - left}px ${event.clientY - top}px`;
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
    };
    setIsDragging(true);
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    moveCursor(event);
    const current = drag.current;
    const card = topCard.current;
    if (!current || !card) return;

    const elapsed = event.timeStamp - current.lastTime;
    if (elapsed > 0) current.speed = (event.clientX - current.lastX) / elapsed;
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;

    const distance = event.clientX - current.startX;
    const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, distance * 0.04));
    card.style.setProperty("--drag-x", `${distance}px`);
    card.style.setProperty("--drag-tilt", `${tilt}deg`);
  };

  const releaseDrag = () => {
    drag.current = null;
    topCard.current?.style.removeProperty("--drag-x");
    topCard.current?.style.removeProperty("--drag-tilt");
    setIsDragging(false);
  };

  const endDrag = () => {
    const current = drag.current;
    if (!current) return;
    const distance = current.lastX - current.startX;
    const isFlick = Math.abs(current.speed) > THROW_SPEED && Math.abs(distance) > 16;
    releaseDrag();
    if (isFlick || Math.abs(distance) > THROW_DISTANCE) {
      throwCard(distance < 0 ? "left" : "right");
    }
  };

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Les modèles en photo"
      className="mx-auto w-full max-w-[33rem] min-w-0 px-2 pt-7 pb-1 sm:px-6 md:px-3 lg:px-6 lg:pt-8"
      onFocus={(event) => event.target.matches(":focus-visible") && setIsHeld(true)}
      onBlur={() => setIsHeld(false)}
    >
      <div
        className="deck relative grid touch-pan-y select-none"
        data-dragging={isDragging}
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          moveCursor(event);
          setIsHeld(true);
        }}
        onPointerLeave={() => setIsHeld(false)}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={releaseDrag}
      >
        {PRODUCTS.map((slide, index) => {
          const depth = depthOf(index, active);
          const isTop = depth === 0;
          return (
            <div
              key={slide.id}
              ref={isTop ? topCard : undefined}
              role="group"
              aria-roledescription="carte"
              aria-label={`${index + 1} sur ${COUNT}`}
              aria-hidden={!isTop}
              className={`deck-card ${index === entering ? "deck-card-entering" : ""}`}
              style={cardStyle(index, deck)}
            >
              <div
                className={`deck-card-body ${isTop ? "deck-wiggle" : ""}`}
                data-paused={isStopped || isDragging}
              >
                <div className={`relative aspect-[6/5] overflow-hidden rounded-[18px] transition-opacity duration-300 lg:rounded-[22px] ${
                    depth === 2 ? "opacity-0" : "bg-raised"
                  }`}>
                  <Image
                    src={slide.images.hero}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1216px) 540px, (min-width: 768px) 46vw, 90vw"
                    quality={88}
                    placeholder="blur"
                    decoding={index === 0 ? "sync" : "async"}
                    // Les cartes visibles se chargent d'abord, les autres attendent leur tour.
                    loading={depth < STACK_TRANSFORMS.length ? "eager" : "lazy"}
                    draggable={false}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-end justify-between gap-x-3 px-2 pt-4 pb-2 min-[360px]:flex-nowrap lg:px-3 lg:pt-5 lg:pb-3">
                  <div className="min-w-0">
                    <p className="text-sm text-mist">{slide.brand}</p>
                    <p className="truncate font-display text-xl leading-tight font-extrabold tracking-tight lg:text-[1.75rem]">
                      {slide.name}
                    </p>
                  </div>
                  <p className="shrink-0 font-display font-bold whitespace-nowrap text-lime tabular-nums lg:text-lg">
                    {formatPrice(slide.price)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={cursor} aria-hidden="true" className="deck-cursor">
          <span>Glisser</span>
        </div>
      </div>

      <p aria-live={isStopped || isHeld ? "polite" : "off"} className="sr-only">
        {product.name}, {formatPrice(product.price)}
      </p>

      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={bringBack}
          aria-label="Carte précédente"
          className={roundButton}
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <p
          aria-hidden="true"
          className="flex h-11 items-center gap-2.5 rounded-full bg-ink px-5 text-[0.9375rem] font-semibold"
        >
          <MoveHorizontal className="size-5 text-lime" />
          Glisse
        </p>
        <button
          type="button"
          onClick={() => throwCard()}
          aria-label="Carte suivante"
          className={roundButton}
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="mx-auto mt-2 flex max-w-80 items-center gap-1.5">
        {PRODUCTS.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Afficher ${slide.name}`}
            aria-current={index === active}
            className="group flex h-11 flex-1 items-center"
          >
            <span className="h-1 w-full overflow-hidden rounded-full bg-line-strong transition-colors group-hover:bg-sage">
              {index === active && (
                <span
                  key={active}
                  data-paused={isStopped || isHeld || isDragging}
                  onAnimationEnd={() => throwCard()}
                  className="carousel-progress block h-full rounded-full bg-lime"
                />
              )}
            </span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIsStopped((stopped) => !stopped)}
          aria-label={isStopped ? "Reprendre l’animation" : "Mettre l’animation en pause"}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-mist transition-colors hover:text-lime motion-reduce:hidden"
        >
          {isStopped ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
    </section>
  );
};
