import { Suspense } from "react";
import { io } from "next/cache";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ReportsScreen } from "@/components/admin/reports/reports-screen";
import { logAdminError } from "@/lib/admin/log-error";
import { listAdminProducts } from "@/lib/admin/product-service";
import { listAdminSales } from "@/lib/admin/sales-service";

export const metadata = {
  title: "Relatórios",
};

// Lê produtos e vendas direto do Supabase a cada acesso, para os relatórios
// sempre refletirem os dados atuais (inclusive edições feitas no painel).
async function ReportsData() {
  // Fora do allSettled: durante o prerender o io() suspende a rota (fallback do
  // Suspense no shell estático) em vez de ser capturado como erro de leitura.
  await io();

  const [productsResult, salesResult] =
    await Promise.allSettled([
      listAdminProducts(),
      listAdminSales(),
    ]);

  let products = [];
  let productsLoadError = null;
  if (
    productsResult.status === "fulfilled"
  ) {
    products = productsResult.value;
  } else {
    logAdminError(
      "[admin/reports] carregar produtos",
      productsResult.reason
    );
    productsLoadError = {
      code:
        productsResult.reason?.code ?? null,
    };
  }

  let sales = [];
  let salesLoadError = null;
  if (salesResult.status === "fulfilled") {
    sales = salesResult.value;
  } else {
    logAdminError(
      "[admin/reports] carregar vendas",
      salesResult.reason
    );
    salesLoadError = {
      code: salesResult.reason?.code ?? null,
    };
  }

  return (
    <ReportsScreen
      products={products}
      productsLoadError={productsLoadError}
      sales={sales}
      salesLoadError={salesLoadError}
    />
  );
}

export default function Reports() {
  return (
    <div className='flex flex-1 flex-col lg:flex-none lg:gap-6'>
      <AdminPageHeader title='Relatórios' />
      <Suspense
        fallback={
          <div
            className='flex-1 bg-card'
            aria-busy='true'
          />
        }>
        <ReportsData />
      </Suspense>
    </div>
  );
}
