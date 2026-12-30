import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Field({ label, className, ...input }: { label: string } & ComponentProps<"input">) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm">{label}</span>
      <input
        required
        {...input}
        className="h-12 w-full rounded-xl border border-black/25 bg-white px-4"
      />
    </label>
  );
}

export const primaryButton =
  "bg-foreground h-12 rounded-full px-7 font-medium text-white hover:opacity-85";

/** Reads a text field from a submitted form. */
export const formText = (data: FormData, name: string) => String(data.get(name) ?? "").trim();
