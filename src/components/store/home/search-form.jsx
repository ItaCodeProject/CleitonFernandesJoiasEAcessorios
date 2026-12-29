import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

/** Busca que leva ao catálogo já filtrado (/catalog?q=...). */
export function SearchForm({ placeholder, className, inputClassName }) {
  return (
    <form action="/catalog" role="search" className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-charcoal-mid"
        aria-hidden="true"
      />
      <input
        type="search"
        name="q"
        aria-label="Buscar por nome ou código da peça"
        placeholder={placeholder}
        className={cn(
          "h-11 w-full rounded-xl border border-brand-ochre bg-brand-sand pr-4 pl-11 text-base text-brand-charcoal shadow-[0_0_6px_rgb(167_131_91/0.5)] outline-none placeholder:text-charcoal-mid focus-visible:ring-2 focus-visible:ring-ring",
          inputClassName
        )}
      />
    </form>
  );
}
