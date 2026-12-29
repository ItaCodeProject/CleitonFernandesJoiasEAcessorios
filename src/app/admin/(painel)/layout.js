import { Suspense } from "react";

import { AdminSearchProvider } from "@/components/admin/admin-search";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { MobileHeader } from "@/components/admin/mobile-header";
import { ProductsStoreProvider } from "@/components/admin/products-store";
import { SalesStoreProvider } from "@/components/admin/sales-store";

// Estrutura do painel: menu lateral no desktop, barra superior no mobile.
// TODO: proteger estas rotas verificando a sessão.
export default function PainelLayout({ children }) {
  return (
    <ProductsStoreProvider>
    <SalesStoreProvider>
    <div className="min-h-dvh bg-card lg:grid lg:grid-cols-[16.25rem_minmax(0,1fr)] lg:bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-medium focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <AdminSidebar />
      <Suspense fallback={null}>
        <AdminSearchProvider>
          <div className="flex min-h-dvh min-w-0 flex-col">
            <MobileHeader />
            <main id="conteudo" className="flex flex-1 flex-col lg:px-8 lg:py-8">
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
