import { cn } from "@/lib/utils";

import { LETTERS, MARK } from "./logo-paths";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="140 0 526 859" fill="currentColor" className={className} aria-hidden>
      {Object.values(MARK).map((d) => (
        <path key={d} d={d} fillRule="evenodd" />
      ))}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="33 910 736 222" fill="currentColor" className={className} aria-hidden>
      {LETTERS.map(([letter, d]) => (
        <path key={letter} d={d} fillRule="evenodd" />
      ))}
    </svg>
  );
}

/** The small diamond under the logo, used as a separator and as the carousel marker. */
export function Diamond({ className }: { className?: string }) {
  return <span aria-hidden className={cn("inline-block size-2 rotate-45 bg-current", className)} />;
}
