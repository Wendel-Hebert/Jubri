import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";

import { StoreSync } from "@/stores/store-sync";

import "./globals.css";

const geist = Geist({ variable: "--font-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "JuBri", template: "%s | JuBri" },
  description: "Roupas fitness femininas JuBri. Sofisticação e sutileza.",
};

// Runs before the first paint: decides whether the intro plays and whether glass can bend light.
const boot = `(function(d,r){
try{if(location.pathname!=="/"||sessionStorage.getItem("jubri-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.intro="done"}catch(e){d.intro="done"}
if("userAgentData" in navigator)d.liquid=""
})(document.documentElement.dataset)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <svg className="absolute size-0" aria-hidden>
          <filter id="liquid" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.011" numOctaves="1" seed="7" />
            <feGaussianBlur stdDeviation="3" result="waves" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="waves"
              scale="110"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <StoreSync />
        {children}
      </body>
    </html>
  );
}
