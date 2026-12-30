"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const sizes = {
  sm: { box: "h-7 gap-0.5 px-1 text-sm", button: "size-6", icon: "size-3.5" },
  md: { box: "h-12 gap-1 px-1.5 text-base", button: "size-9", icon: "size-4" },
};

/** Botões − e + com a quantidade no meio. */
export function QuantityStepper({ value, min = 1, max, onChange, label, size = "md", className }) {
  const style = sizes[size];
  const buttonClassName = cn(
    "inline-flex items-center justify-center rounded-md outline-none hover:bg-brand-ochre/15 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-35",
    style.button
  );

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-lg border border-brand-ochre/60 bg-brand-linen shadow-[0_0_6px_rgb(167_131_91/0.5)]",
        style.box,
        className
      )}
    >
      <button
        type="button"
        aria-label="Diminuir quantidade"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={buttonClassName}
      >
        <Minus className={style.icon} aria-hidden="true" />
      </button>
      <output aria-live="polite" className="min-w-5 text-center font-medium tabular-nums">
        {value}
      </output>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={buttonClassName}
      >
        <Plus className={style.icon} aria-hidden="true" />
      </button>
    </div>
  );
}
