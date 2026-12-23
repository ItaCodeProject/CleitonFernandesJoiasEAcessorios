import { Gem } from "lucide-react";

/** Estado vazio com mensagem e ação opcional (`children`). */
export function StockEmpty({ title, description, children }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-brand-ochre/60 bg-card px-6 py-12 text-center">
      <Gem className="size-8 text-brand-ochre" strokeWidth={1.5} aria-hidden="true" />
      <p className="font-heading text-xl font-semibold">{title}</p>
      <p className="max-w-sm text-sm text-charcoal-mid">{description}</p>
      {children}
    </div>
  );
}
