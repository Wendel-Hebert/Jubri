"use client";

import { useEffect, useState } from "react";

let hasNavigated = false;

/** A sheet of liquid glass crosses the screen on page changes, but not on the first load. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const [play] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {play && (
        <div
          aria-hidden
          className="page-pane glass-clear pointer-events-none fixed inset-y-0 left-0 z-60 w-[45vw]"
        />
      )}
      <div className={play ? "page-in" : undefined}>{children}</div>
    </>
  );
}
