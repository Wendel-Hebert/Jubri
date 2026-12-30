"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { Mark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

import bestSellers from "./images/carrossel-mais-comprados.webp";
import pants from "./images/carrossel-calcas.webp";
import dry from "./images/carrossel-dry.webp";
import { useAutoplay } from "./use-autoplay";

type Slide = {
  title: string;
  text: string;
  action: { label: string; href: string };
  field: string;
  light?: boolean;
  /** Black field: the arrows need a lighter circle to show. */
  black?: boolean;
  /** Transparent background, so the mark shows behind it. */
  photo: StaticImageData;
};

const SLIDES: Slide[] = [
  {
    title: "A linha Dry chegou.",
    text: "Tecido leve que seca rápido, do primeiro ao último exercício.",
    action: { label: "Ver a linha Dry", href: "/explorar?q=dry+fit" },
    field: "bg-sand",
    light: true,
    photo: dry,
  },
  {
    title: "Os mais comprados da semana.",
    text: "Legging Sustenta e Top Firme lideram a lista.",
    action: { label: "Ver mais comprados", href: "/explorar?ordem=mais-comprados" },
    field: "bg-foreground text-white",
    black: true,
    photo: bestSellers,
  },
  {
    title: "Calças para o treino todo.",
    text: "Do aquecimento ao caminho de casa, sem perder a forma.",
    action: { label: "Ver calças", href: "/explorar?tipo=calca" },
    field: "bg-concrete text-white",
    photo: pants,
  },
];

type Direction = "next" | "prev";

export function Hero() {
  const [{ index, previous, direction }, setMove] = useState<{
    index: number;
    previous: number | null;
    direction: Direction;
  }>({ index: 0, previous: null, direction: "next" });
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const swipeStart = useRef<number | null>(null);

  const go = (to: number, towards: Direction) =>
    setMove((move) =>
      to === move.index ? move : { index: to, previous: move.index, direction: towards },
    );
  const next = () => go((index + 1) % SLIDES.length, "next");
  const prev = () => go((index - 1 + SLIDES.length) % SLIDES.length, "prev");

  useAutoplay(next, 6500, !hovering && !focused, index);

  const light = SLIDES[index].light;
  const arrow = cn(
    "absolute top-[36%] z-4 grid size-11 -translate-y-1/2 place-items-center rounded-full text-white transition-colors md:top-1/2 md:size-16",
    SLIDES[index].black ? "bg-white/20 hover:bg-white/35" : "bg-black/35 hover:bg-black/55",
  );

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Novidades"
      className="relative -mt-24 h-[min(88svh,50rem)] min-h-[36rem] touch-pan-y overflow-hidden"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      // Keyboard only: a tap also leaves focus on the button, and must not stop the carousel.
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onPointerDown={(event) => {
        swipeStart.current = event.clientX;
      }}
      onPointerUp={(event) => {
        const moved = event.clientX - (swipeStart.current ?? event.clientX);
        swipeStart.current = null;
        if (moved < -50) next();
        if (moved > 50) prev();
      }}
    >
      {SLIDES.map(({ title, text, action, field, light: isLight, photo }, i) => {
        const active = i === index;
        return (
          <div
            key={title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${SLIDES.length}`}
            inert={!active}
            data-state={active ? "active" : i === previous ? "leaving" : "idle"}
            data-dir={previous === null ? undefined : direction}
            className={cn("hero-slide absolute inset-0", field)}
          >
            <Mark
              className={cn(
                "absolute top-[-14%] left-[46%] h-[150%]",
                isLight ? "text-white/30" : "text-white/10",
              )}
            />
            <div className="mx-auto grid h-full max-w-7xl grid-rows-[1fr_auto] px-6 pt-24 pb-24 select-none md:grid-cols-[1.05fr_1fr] md:grid-rows-1 md:items-center md:pb-16 md:max-[1500px]:px-28">
              {/* Phones: fills the space above the text. Larger screens: covers the whole slide. */}
              <div className="relative -mx-6 mask-b-from-80% md:absolute md:inset-x-0 md:top-18 md:bottom-0 md:mx-auto md:max-w-[100rem] md:mask-none">
                <Image
                  src={photo}
                  alt=""
                  fill
                  draggable={false}
                  loading="eager"
                  sizes="(max-width: 768px) 45rem, 100rem"
                  className="object-cover object-[96%_0] md:object-contain md:object-right-bottom"
                />
              </div>
              <div className="relative">
                <h2 className="font-heading max-w-[11ch] text-[clamp(2.4rem,6.4vw,5.75rem)] leading-[1.02] text-balance">
                  {title}
                </h2>
                <p className="mt-4 max-w-[36ch] text-base sm:text-lg">{text}</p>
                <Link
                  href={action.href}
                  draggable={false}
                  className={cn(
                    "mt-6 inline-block rounded-full px-6 py-3 font-medium transition-opacity hover:opacity-85",
                    isLight ? "bg-foreground text-white" : "text-foreground bg-white",
                  )}
                >
                  {action.label}
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {previous !== null && (
        <div
          key={`${previous}-${index}`}
          data-dir={direction}
          aria-hidden
          className="hero-pane glass-clear pointer-events-none absolute inset-y-0 z-3 w-[22%]"
        />
      )}

      <div className="absolute inset-x-0 bottom-5 z-4 mx-auto max-w-7xl px-6 md:max-[1500px]:px-28">
        <div className={cn("flex", light ? "text-foreground" : "text-white")}>
          {SLIDES.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              aria-label={`Ir para o anúncio ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i, i > index ? "next" : "prev")}
              className="grid h-11 w-8 place-items-center first:-ml-2"
            >
              <span
                className={cn(
                  "size-2.5 rotate-45 border border-current transition-all duration-300",
                  i === index && "scale-130 bg-current",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className={cn(arrow, "left-2 md:left-6")}
        onClick={prev}
        aria-label="Anúncio anterior"
      >
        <ChevronLeft strokeWidth={1.25} className="size-6 md:size-8" />
      </button>
      <button
        type="button"
        className={cn(arrow, "right-2 md:right-6")}
        onClick={next}
        aria-label="Próximo anúncio"
      >
        <ChevronRight strokeWidth={1.25} className="size-6 md:size-8" />
      </button>
    </section>
  );
}
