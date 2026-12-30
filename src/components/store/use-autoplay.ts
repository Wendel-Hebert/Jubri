"use client";

import { useEffect, useEffectEvent } from "react";

/** Calls `tick` every `ms` while `playing`. Never runs for people who ask for less motion. */
export function useAutoplay(tick: () => void, ms: number, playing: boolean, restartKey?: unknown) {
  const onTick = useEffectEvent(tick);
  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const introDone = document.documentElement.dataset.intro === "done";
      if (introDone && !document.hidden) onTick();
    }, ms);
    return () => clearInterval(timer);
  }, [ms, playing, restartKey]);
}
