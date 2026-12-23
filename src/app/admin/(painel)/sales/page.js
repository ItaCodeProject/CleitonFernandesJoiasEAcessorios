import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SalesScreen } from "@/components/admin/sales/sales-screen";

export const metadata = { title: "Vendas" };

export default function Sales() {
  return (
    <div className="flex flex-1 flex-col lg:flex-none lg:gap-6">
      <AdminPageHeader title="Vendas" />
      <Suspense fallback={<div className="flex-1 bg-card" aria-busy="true" />}>
        <SalesScreen />
      </Suspense>
    </div>
  );
}
