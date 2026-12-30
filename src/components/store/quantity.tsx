import { Minus, Plus } from "lucide-react";

export function Quantity({
  value,
  max,
  onChange,
  label,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
}) {
  const button = "grid size-10 place-items-center rounded-full disabled:opacity-30";
  return (
    <div
      role="group"
      aria-label={`Quantidade de ${label}`}
      className="inline-flex items-center rounded-full border border-black/20"
    >
      <button
        type="button"
        className={button}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        aria-label="Diminuir"
      >
        <Minus className="size-4" />
      </button>
      <span className="min-w-6 text-center tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={button}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        aria-label="Aumentar"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
