"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

const arrowClassName =
  "inline-flex size-10 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";

export function CatalogPagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Páginas do catálogo" className="mt-8 flex items-center justify-center gap-2">
      <button
        type="button"
        aria-label="Página anterior"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={arrowClassName}
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Página ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
          className={cn(
            "size-9 rounded-lg border border-brand-ochre/50 font-heading text-sm font-bold shadow-[0_0_5px_rgb(167_131_91/0.5)] outline-none focus-visible:ring-2 focus-visible:ring-ring",
            number === page ? "bg-brand-charcoal text-brand-yellow" : "bg-brand-linen"
          )}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        aria-label="Próxima página"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
        className={arrowClassName}
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
    </nav>
  );
}
