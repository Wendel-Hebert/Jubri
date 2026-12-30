import { useId } from "react";

import type { ProductType } from "@/lib/catalog";

type Shape = { body: string; dark?: string; light?: string; folds?: string };

// Drawn on a 400 x 400 canvas. They stand in for the store's product photos.
const SHAPES: Record<ProductType, Shape> = {
  blusa: {
    body: "M146 58C164 90 236 90 254 58L300 76C326 86 338 104 348 130L380 206L324 230L303 190C298 240 300 300 307 350C240 364 160 364 93 350C100 300 102 240 97 190L76 230L20 206L52 130C62 104 74 86 100 76Z",
    dark: "M146 58C172 68 228 68 254 58C236 90 164 90 146 58ZM20 206L25 194L81 218L76 230ZM380 206L375 194L319 218L324 230Z",
    light: "M136 62L146 58C164 90 236 90 254 58L264 62C244 104 156 104 136 62Z",
    folds:
      "M97 190C112 176 118 150 116 126M303 190C288 176 282 150 284 126M120 340C132 300 128 262 116 226M280 344C264 300 272 262 286 232M172 350C178 320 176 296 168 270",
  },
  short: {
    body: "M94 78H306L318 138L354 312C314 330 262 332 218 324L200 214L182 324C138 332 86 330 46 312L82 138Z",
    dark: "M94 78H306L311 104H89ZM196 104H204L200 214Z",
    light: "M82 138L92 104L104 104L74 320L46 312ZM318 138L308 104L296 104L326 320L354 312Z",
    folds:
      "M190 104C188 122 180 134 176 156M210 104C212 122 220 134 224 156M130 318C140 288 138 262 128 240M270 318C260 288 262 262 272 240",
  },
  calca: {
    body: "M132 28H268C284 84 288 122 280 184C274 246 264 314 260 380H216C214 304 208 226 200 156C192 226 186 304 184 380H140C136 314 126 246 120 184C112 122 116 84 132 28Z",
    dark: "M132 28H268L276 62C240 76 160 76 124 62ZM140 370H184V380H140ZM216 370H260V380H216Z",
    light:
      "M120 184C112 140 116 100 124 62L136 65C126 110 128 160 134 200C142 260 148 320 150 370H140C136 314 126 246 120 184Z",
    folds: "M200 74V156M142 262C156 270 168 270 180 264M220 264C232 270 244 270 258 262",
  },
  top: {
    body: "M112 62H148C152 116 172 144 200 144C228 144 248 116 252 62H288C288 108 300 138 326 160C318 206 316 246 318 286C246 302 154 302 82 286C84 246 82 206 74 160C100 138 112 108 112 62Z",
    dark: "M83 256C154 272 246 272 317 256L318 286C246 302 154 302 82 286Z",
    light:
      "M140 62H148C152 116 172 144 200 144C228 144 248 116 252 62H260C258 124 232 156 200 156C168 156 142 124 140 62Z",
    folds: "M112 160C120 200 150 226 194 230M288 160C280 200 250 226 206 230M200 156V262",
  },
};

export function Garment({
  type,
  color,
  className,
}: {
  type: ProductType;
  color: string;
  className?: string;
}) {
  const id = useId();
  const shape = SHAPES[type];
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0.25">
          <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="0.32" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.32" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.38" cy="0.3" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <clipPath id={`${id}-clip`}>
          <path d={shape.body} />
        </clipPath>
      </defs>
      <path d={shape.body} fill={color} />
      <g clipPath={`url(#${id}-clip)`}>
        <path d={shape.dark} fill="#000" opacity="0.2" />
        <path d={shape.light} fill="#fff" opacity="0.14" />
        <path
          d={shape.folds}
          fill="none"
          stroke="#000"
          strokeWidth="7"
          opacity="0.17"
          filter={`url(#${id}-soft)`}
        />
        <path d={shape.body} fill={`url(#${id}-side)`} />
        <path d={shape.body} fill={`url(#${id}-glow)`} />
      </g>
    </svg>
  );
}
