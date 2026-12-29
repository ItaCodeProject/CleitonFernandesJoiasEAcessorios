"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Download } from "lucide-react";

import { DataLoadError } from "@/components/admin/data-load-error";
import { SalesLoadError } from "@/components/admin/sales/sales-load-error";
import { NativeSelect } from "@/components/ui/native-select";
import { downloadCsv } from "@/lib/admin/download";
import { PERIODS, REPORT_TABS, buildReportHref, filterByPeriod, parseReportQuery } from "@/lib/admin/report-query";
import { buildSalesCsv, filterSales } from "@/lib/admin/sales-query";
import { buildStockCsv, csvFilename } from "@/lib/admin/stock-query";
import { cn } from "@/lib/utils";
import { ProductsReport } from "./products-report";
import { SalesReport } from "./sales-report";

/** Tela de relatórios de produtos e de vendas (dados reais do Supabase). */
export function ReportsScreen({
  products = [],
  productsLoadError = null,
  sales: allSales = [],
  salesLoadError = null,
}) {
  const router = useRouter();
  const query = parseReportQuery(useSearchParams());
  const [now] = useState(() => new Date());

  const isSales = query.tab === "sales";
  const exportUnavailable = isSales ? Boolean(salesLoadError) : Boolean(productsLoadError);
  const sales = filterByPeriod(allSales, query.period, now);

  function handleExport() {
    if (exportUnavailable) return;
    if (isSales) downloadCsv(buildSalesCsv(filterSales(sales, { q: "", filter: "" })), csvFilename("vendas"));
    else downloadCsv(buildStockCsv(products), csvFilename("produtos"));
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 bg-card px-4 py-3 lg:bg-transparent lg:p-0">
        <nav aria-label="Tipo de relatório" className="grid w-full grid-cols-2 gap-1 rounded-[10px] border border-brand-ochre/60 bg-background p-1 sm:w-64 lg:bg-card">
          {REPORT_TABS.map(({ value, label }) => {
            const active = value === query.tab;
            return (
              <Link
                key={value}
                href={buildReportHref({ ...query, tab: value })}
                replace
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center justify-center rounded-md text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "bg-brand-charcoal text-brand-yellow" : "hover:bg-black/5"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {isSales ? (
          <div className="min-w-0 flex-1 sm:max-w-52">
            <NativeSelect
              aria-label="Período"
              value={query.period}
              onChange={(event) => router.replace(buildReportHref({ ...query, period: event.target.value }), { scroll: false })}
            >
              {PERIODS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </NativeSelect>
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleExport}
          disabled={exportUnavailable}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-brand-charcoal px-4 text-sm font-semibold whitespace-nowrap text-light-gray transition-colors outline-none hover:bg-black focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto sm:flex-none lg:px-[22px]",
            !isSales && "flex-1"
          )}
        >
          <Download className="size-[18px]" aria-hidden="true" />
          <span>
            Exportar<span className={cn(isSales && "sr-only sm:not-sr-only")}> relatório</span>
          </span>
        </button>
      </div>

      {isSales ? (
        salesLoadError ? (
          <SalesLoadError code={salesLoadError.code} retryHref="/admin/reports?tab=sales" />
        ) : (
          <SalesReport sales={sales} period={query.period} now={now} />
        )
      ) : productsLoadError ? (
        <DataLoadError
          title="Não foi possível carregar os produtos"
          description="O usuário admin ainda não tem permissão para ler a tabela products no Supabase. Rode o script supabase/setup.sql no SQL Editor do Supabase e tente novamente."
          code={productsLoadError.code}
          retryHref="/admin/reports"
        />
      ) : (
        <ProductsReport products={products} />
      )}
    </>
  );
}
