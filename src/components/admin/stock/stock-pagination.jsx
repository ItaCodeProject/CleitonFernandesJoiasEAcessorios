import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { buildStockSearch } from "@/lib/admin/stock-url";
import { cn } from "@/lib/utils";

/** Monta os itens da paginação: [1, "…", 4, 5, 6, "…", 63] */
function getPageItems(page, totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = [...new Set([1, totalPages, page - 1, page, page + 1])]
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);
  const items = [];
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) items.push(`gap-${p}`);
    items.push(p);
  });
  return items;
}

const item =
  "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg px-2 text-sm font-medium tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Paginação do estoque e das vendas. */
export function StockPagination({ query, page, totalPages, basePath = "/admin/stock" }) {
  if (totalPages <= 1) return null;

  const buildHref = (current, updates) => `${basePath}${buildStockSearch(current, updates)}`;

  const edge = (target, disabled, label, children) =>
    disabled ? (
      <span aria-disabled="true" className={cn(item, "text-muted-foreground/60")}>
        {children}
      </span>
    ) : (
      <Link href={buildHref(query, { page: target })} scroll={false} aria-label={label} className={cn(item, "hover:bg-brand-sand/60")}>
        {children}
      </Link>
    );

  return (
    <nav aria-label="Paginação" className="flex items-center justify-center gap-1 bg-card px-4 pb-4 lg:bg-transparent lg:p-0">
      {edge(page - 1, page <= 1, "Página anterior", <><ChevronLeft className="size-4" aria-hidden="true" /><span className="hidden sm:inline">Anterior</span></>)}

      <span className="px-2 text-sm text-charcoal-mid sm:hidden">
        {page} de {totalPages}
      </span>
      <ul className="hidden items-center gap-1 sm:flex">
        {getPageItems(page, totalPages).map((p) =>
          typeof p === "string" ? (
            <li key={p} aria-hidden="true" className="px-1 text-muted-foreground">…</li>
          ) : (
            <li key={p}>
              {p === page ? (
                <span aria-current="page" className={cn(item, "bg-brand-charcoal text-brand-yellow")}>{p}</span>
              ) : (
                <Link href={buildHref(query, { page: p })} scroll={false} aria-label={`Página ${p}`} className={cn(item, "hover:bg-brand-sand/60")}>
                  {p}
                </Link>
              )}
            </li>
          )
        )}
      </ul>

      {edge(page + 1, page >= totalPages, "Próxima página", <><span className="hidden sm:inline">Próxima</span><ChevronRight className="size-4" aria-hidden="true" /></>)}
    </nav>
  );
}
