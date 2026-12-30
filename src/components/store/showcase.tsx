"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";

import { PRODUCT_TYPES, type ProductType } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import blouse from "./images/peca-blusa.webp";
import pants from "./images/peca-calca.webp";
import shorts from "./images/peca-short.webp";
import top from "./images/peca-top.webp";
import { useAutoplay } from "./use-autoplay";

type Item = { type: ProductType; photo: StaticImageData };

const ITEMS: Item[] = [
  { type: "blusa", photo: blouse },
  { type: "short", photo: shorts },
  { type: "calca", photo: pants },
  { type: "top", photo: top },
];

function Piece({ photo }: Item) {
  return <Image src={photo} alt="" fill sizes="(max-width: 640px) 100vw, 40rem" loading="eager" />;
}

export function Showcase() {
  const [{ index, previous }, setTurn] = useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const [hovering, setHovering] = useState(false);

  const show = (to: number) =>
    setTurn((turn) => (to === turn.index ? turn : { index: to, previous: turn.index }));
  useAutoplay(() => show((index + 1) % ITEMS.length), 3200, !hovering, index);

  return (
    <section
      aria-label="Conforto e estilo"
      className="bg-foreground relative overflow-hidden text-white"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      <div className="mx-auto flex min-h-[44rem] max-w-7xl flex-col justify-between px-6 pt-16 pb-28 sm:min-h-[54rem] sm:pt-20 sm:pb-32">
        <p className="font-heading max-w-[9ch] text-[clamp(2.6rem,7vw,6.4rem)] leading-[0.98]">
          Conforto para superar limites.
        </p>

        <div className="pointer-events-none absolute inset-0 grid place-items-center perspective-[1100px]">
          <div className="relative size-[min(78vw,27rem)]">
            {previous !== null && (
              <div key={`out-${previous}-${index}`} className="turn-out absolute inset-0">
                <Piece {...ITEMS[previous]} />
              </div>
            )}
            <div
              key={`in-${index}`}
              className={cn("absolute inset-0", previous !== null && "turn-in")}
            >
              <Piece {...ITEMS[index]} />
            </div>
          </div>
        </div>

        <p className="font-heading relative max-w-[10ch] self-end text-right text-[clamp(2.6rem,7vw,6.4rem)] leading-[0.98]">
          Estilo para marcar presença.
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-5 flex justify-center px-3">
        <ul className="glass text-foreground flex max-w-full rounded-full p-1">
          {ITEMS.map(({ type }, i) => (
            <li key={type}>
              <Link
                href={`/explorar?tipo=${type}`}
                onPointerEnter={() => show(i)}
                onFocus={() => show(i)}
                className={cn(
                  "block rounded-full px-3 py-2 text-sm transition-colors duration-300 sm:px-5",
                  i === index && "bg-foreground text-white",
                )}
              >
                {PRODUCT_TYPES[type]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
