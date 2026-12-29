import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ReportsScreen } from "@/components/admin/reports/reports-screen";

export const metadata = { title: "Relatórios" };

export default function Reports() {
  return (
    <div className="flex flex-1 flex-col lg:flex-none lg:gap-6">
      <AdminPageHeader title="Relatórios" />
      <Suspense fallback={<div className="flex-1 bg-card" aria-busy="true" />}>
        <ReportsScreen />
      </Suspense>
    </div>
  );
}
