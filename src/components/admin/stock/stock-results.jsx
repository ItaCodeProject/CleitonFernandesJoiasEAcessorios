"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { useProductsStore } from "@/components/admin/products-store";
import { filterProducts, paginateProducts, parseStockQuery } from "@/lib/admin/stock-query";
import { StockEmpty } from "./stock-empty";
import { StockList } from "./stock-list";
import { StockPagination } from "./stock-pagination";
import { StockTable } from "./stock-table";

/**
 * Tabela (desktop) / lista (mobile) com os filtros da URL aplicados.
 * Lê as peças em memória (products-store).
 */
export function StockResults() {
  const searchParams = useSearchParams();
  const { items: allItems } = useProductsStore();
  const query = parseStockQuery(searchParams);
  const { items, total, page, totalPages } = paginateProducts(filterProducts(allItems, query), query.page);
  const filtered = Boolean(query.q || query.filter);

  if (total === 0) {
    return (
      <div className="flex-1 bg-card p-4 lg:flex-none lg:bg-transparent lg:p-0">
        {filtered ? (
          <StockEmpty
            title="Nenhuma peça encontrada"
            description="Nenhuma peça combina com o filtro ou a busca atual."
          >
            <Link
              href="/admin/stock"
              scroll={false}
              className="mt-2 rounded-lg bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-brand-linen outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Limpar filtros
            </Link>
          </StockEmpty>
        ) : (
          <StockEmpty
            title="Nenhuma peça cadastrada"
            description="Cadastre a primeira peça para ela aparecer aqui e na loja."
          />
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-card lg:flex-none lg:gap-4 lg:bg-transparent">
      <p className="sr-only" aria-live="polite">
        {total === 1 ? "1 peça encontrada" : `${total} peças encontradas`}
      </p>
      <StockTable items={items} />
      <StockList items={items} />
      <StockPagination query={query} page={page} totalPages={totalPages} />
    </div>
  );
}
