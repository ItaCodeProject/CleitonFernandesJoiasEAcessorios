import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ExportButton, NewPartLink } from "@/components/admin/stock/stock-actions";
import { StockFilters } from "@/components/admin/stock/stock-filters";
import { StockResults } from "@/components/admin/stock/stock-results";
import { StockSummary } from "@/components/admin/stock/stock-summary";
import { StockNotice } from "@/components/admin/stock/stock-notice";
import { getStockCategories } from "@/lib/admin/stock-service";

export const metadata = { title: "Estoque" };

async function Filters() {
  return <StockFilters categories={await getStockCategories()} />;
}

export default function Stock() {
  return (
    <div className="flex flex-1 flex-col lg:flex-none lg:gap-6">
      <AdminPageHeader title="Estoque">
        <Suspense fallback={null}>
          <ExportButton />
        </Suspense>
        <NewPartLink />
      </AdminPageHeader>

      <StockNotice />

      <StockSummary />

      <Suspense fallback={null}>
        <Filters />
      </Suspense>

      <Suspense fallback={<div className="flex-1 bg-card" aria-busy="true" />}>
        <StockResults />
      </Suspense>

      <div className="sticky bottom-0 z-30 mt-auto bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <NewPartLink className="w-full py-3.5" />
      </div>
    </div>
  );
}
