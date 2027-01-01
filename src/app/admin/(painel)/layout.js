import { Suspense } from "react";

import { AdminSearchProvider } from "@/components/admin/admin-search";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { MobileHeader } from "@/components/admin/mobile-header";
import { ProductsStoreProvider } from "@/components/admin/products-store";
import { SalesStoreProvider } from "@/components/admin/sales-store";
import { logAdminError } from "@/lib/admin/log-error";
import { listAdminProducts } from "@/lib/admin/product-service";
import { listAdminSales } from "@/lib/admin/sales-service";
import { requireAdmin } from "@/lib/supabase/auth";

// Casca do painel: menu lateral (desktop) ou barra + drawer (mobile).
// A proteção principal fica no proxy (src/proxy.js); aqui há uma segunda
// verificação no servidor (defesa em profundidade) antes de renderizar o painel.
async function AdminShell({ children }) {
  await requireAdmin();

  const [productsResult, salesResult] =
    await Promise.allSettled([
      listAdminProducts(),
      listAdminSales(),
    ]);

  if (productsResult.status === "rejected") {
    logAdminError(
      "[admin] carregar produtos",
      productsResult.reason
    );
  }

  // Uma falha ao ler as vendas (ex.: falta de permissão) não deve derrubar o
  // restante do painel; a tela de vendas exibe o aviso com a orientação.
  let sales = [];
  let salesLoadError = null;
  if (salesResult.status === "fulfilled") {
    sales = salesResult.value;
  } else {
    logAdminError(
      "[admin] carregar vendas",
      salesResult.reason
    );
    salesLoadError = {
      code: salesResult.reason?.code ?? null,
    };
  }

  return (
    <ProductsStoreProvider
      initialProducts={productsResult.value}>
      <SalesStoreProvider
        initialSales={sales}
        loadError={salesLoadError}>
        <div className='min-h-dvh bg-card lg:grid lg:grid-cols-[16.25rem_minmax(0,1fr)] lg:bg-background'>
          <a
            href='#conteudo'
            className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-medium focus:text-primary-foreground'>
            Pular para o conteúdo
          </a>
          <AdminSidebar />
          <Suspense fallback={null}>
            <AdminSearchProvider>
              <div className='flex min-h-dvh min-w-0 flex-col'>
                <MobileHeader />
                <main
                  id='conteudo'
                  className='flex flex-1 flex-col lg:px-8 lg:py-8'>
                  {children}
                </main>
              </div>
            </AdminSearchProvider>
          </Suspense>
        </div>
      </SalesStoreProvider>
    </ProductsStoreProvider>
  );
}

export default function PainelLayout({
  children,
}) {
  return (
    <Suspense
      fallback={
        <div
          className='min-h-dvh bg-card'
          aria-busy='true'
        />
      }>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
