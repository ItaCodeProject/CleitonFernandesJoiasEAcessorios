"use client";

import { useEffect } from "react";
import { CircleCheck, X } from "lucide-react";

import { useProductsStore } from "@/components/admin/products-store";

const AUTO_HIDE_MS = 5000;

/** Aviso depois de cadastrar, editar ou excluir uma peça. Some sozinho. */
export function StockNotice() {
  const { notice, clearNotice } = useProductsStore();

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(clearNotice, AUTO_HIDE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notice?.id]);

  if (!notice) return null;

  return (
    <div className="bg-background px-4 pt-4 lg:p-0">
      <div role="status" className="flex items-center gap-3 rounded-xl bg-ok-soft py-2.5 pr-2 pl-3.5 text-sm font-medium text-ok-strong">
        <CircleCheck className="size-5 shrink-0" aria-hidden="true" />
        <p className="min-w-0 flex-1">{notice.text}</p>
        <button
          type="button"
          onClick={clearNotice}
          aria-label="Fechar aviso"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors outline-none hover:bg-ok-strong/10 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
