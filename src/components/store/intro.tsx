"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { LETTERS, MARK } from "@/components/brand/logo-paths";

// Each piece enters from the direction its 45 degree cut points to.
const PIECES = [
  { d: MARK.left, x: "-260px", y: "-260px", delay: "0.1s" },
  { d: MARK.right, x: "260px", y: "-260px", delay: "0.25s" },
  { d: MARK.arch, x: "0px", y: "-420px", delay: "0.45s" },
  { d: MARK.dot, x: "180px", y: "-180px", delay: "0.95s" },
];

const HOLD_MS = 3100;
const FLY_MS = 1000;

const finish = () => {
  document.documentElement.dataset.intro = "done";
  try {
    sessionStorage.setItem("jubri-intro", "1");
  } catch {
    // Storage can be blocked. The intro then plays again next time.
  }
};

export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "done") return;

    const flyTo = (part: "mark" | "word") => {
      const from = root.current?.querySelector(`[data-intro-part="${part}"]`);
      const target = document.querySelector(`[data-brand="${part}"]`);
      if (!from || !target) return;
      const a = from.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      from.animate(
        {
          transform: [
            "none",
            `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width})`,
          ],
        },
        { duration: FLY_MS, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "forwards" },
      );
    };

    const leave = () => {
      flyTo("mark");
      flyTo("word");
      const timing = {
        duration: FLY_MS,
        easing: "cubic-bezier(0.7, 0, 0.2, 1)",
        fill: "forwards",
      } as const;
      const part = (name: string) => root.current?.querySelector(`[data-intro-part="${name}"]`);
      part("slogan")?.animate({ opacity: [1, 0] }, { duration: 250, fill: "forwards" });
      // The white sheet lifts, with a glass pane riding its lower edge.
      part("sheet")?.animate({ clipPath: ["inset(0 0 -15% 0)", "inset(0 0 115% 0)"] }, timing);
      part("pane")?.animate({ top: ["103%", "-27%"] }, timing);
    };

    const timers = [setTimeout(leave, HOLD_MS), setTimeout(finish, HOLD_MS + FLY_MS)];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div ref={root} className="intro fixed inset-0 z-70 overflow-hidden">
      <div data-intro-part="sheet" className="absolute inset-0 bg-white" />
      <div
        data-intro-part="pane"
        className="glass-clear absolute inset-x-0 top-[103%] h-[24vh] border-y"
      />
      <div className="absolute inset-0 grid place-content-center justify-items-center gap-6">
        <svg
          data-intro-part="mark"
          viewBox="140 0 526 859"
          fill="currentColor"
          className="h-[38svh] max-h-96 origin-top-left overflow-visible"
          role="img"
          aria-label="JuBri"
        >
          {PIECES.map(({ d, x, y, delay }) => (
            <path
              key={d}
              d={d}
              className="intro-piece"
              style={{ "--x": x, "--y": y, "--delay": delay } as React.CSSProperties}
            />
          ))}
          <path d={MARK.diamond} fillRule="evenodd" className="intro-spin" />
        </svg>
        <svg
          data-intro-part="word"
          viewBox="33 910 736 222"
          fill="currentColor"
          className="w-60 origin-top-left overflow-visible"
          aria-hidden
        >
          {LETTERS.map(([letter, d], i) => (
            <path
              key={letter}
              d={d}
              fillRule="evenodd"
              className="intro-letter"
              style={{ "--delay": `${1.4 + i * 0.08}s` } as React.CSSProperties}
            />
          ))}
        </svg>
        <div data-intro-part="slogan">
          <Image
            src="/brand/slogan.svg"
            alt="Sofisticação e sutileza"
            width={240}
            height={40}
            className="intro-slogan"
            loading="eager"
            unoptimized
          />
        </div>
      </div>
      <button
        type="button"
        onClick={finish}
        className="absolute right-6 bottom-6 px-3 py-2 text-sm underline underline-offset-4"
      >
        Pular abertura
      </button>
    </div>
  );
}
