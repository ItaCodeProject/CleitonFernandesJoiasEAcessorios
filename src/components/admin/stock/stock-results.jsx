"use client";

import { useSearchParams } from "next/navigation";

import { useProductsStore } from "@/components/admin/products-store";
import { filterProducts, paginateProducts, parseStockQuery } from "@/lib/admin/stock-query";
import { StockEmpty, StockEmptyLink } from "./stock-empty";
import { StockList } from "./stock-list";
import { StockPagination } from "./stock-pagination";
import { StockTable } from "./stock-table";

/** Lista de peças com os filtros da URL aplicados. */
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
            <StockEmptyLink href="/admin/stock" scroll={false}>Limpar filtros</StockEmptyLink>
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
