import { Check, LoaderCircle } from "lucide-react";

import { buttonBase } from "@/components/admin/products/button-styles";
import { cn } from "@/lib/utils";

/** Botão de salvar dos formulários do painel. */
export function SaveButton({ pending, className, children }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(buttonBase, "h-12 bg-brand-charcoal text-brand-linen hover:bg-black", className)}
    >
      {pending ? (
        <LoaderCircle className="size-[18px] animate-spin motion-reduce:animate-none" aria-hidden="true" />
      ) : (
        <Check className="size-[18px]" aria-hidden="true" />
      )}
      {pending ? "Salvando…" : children}
    </button>
  );
}
