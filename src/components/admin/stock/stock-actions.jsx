"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Download, Plus } from "lucide-react";

import { useProductsStore } from "@/components/admin/products-store";
import { buildStockCsv, filterProducts, parseStockQuery, stockCsvFilename } from "@/lib/admin/stock-query";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] px-[22px] py-3 text-sm font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * Baixa o relatório CSV com todas as peças do filtro atual.
 * Gerado no navegador a partir das peças em memória.
 */
export function ExportButton() {
  const searchParams = useSearchParams();
  const { items } = useProductsStore();

  function handleExport() {
    const csv = buildStockCsv(filterProducts(items, parseStockQuery(searchParams)));
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = stockCsvFilename();
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      className={cn(base, "border border-brand-charcoal bg-brand-charcoal text-light-gray hover:bg-black")}
    >
      <Download className="size-[18px]" aria-hidden="true" />
      Exportar relatório
    </button>
  );
}

export function NewPartLink({ className }) {
  return (
    <Link
      href="/admin/products/new"
      prefetch={false}
      className={cn(base, "bg-brand-yellow text-brand-charcoal hover:bg-brand-yellow/85", className)}
    >
      <Plus className="size-[18px]" aria-hidden="true" />
      Nova peça
    </Link>
  );
}
