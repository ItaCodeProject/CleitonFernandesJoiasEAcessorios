import { Suspense } from "react";

import { CatalogView } from "@/components/store/catalog-view";
import { StoreFooter } from "@/components/store/store-footer";
import { StoreHeader } from "@/components/store/store-header";
import { ALL_CATEGORIES, getInitialFilters } from "@/lib/store/catalog";
import { getCatalogProducts, getWhatsappNumber } from "@/lib/store/storefront";

export const metadata = { title: "Catálogo | Cleiton Fernandes" };

async function CatalogContent({ searchParams }) {
  // Lê o endereço antes do banco: assim a consulta acontece a cada visita, e não no build.
  const params = await searchParams;
  const products = await getCatalogProducts();
  const categories = [
    ALL_CATEGORIES,
    ...new Set(
      products
        .map((product) => String(product.category ?? "").trim())
        .filter(Boolean)
    ),
  ].sort((a, b) => (a === ALL_CATEGORIES ? -1 : b === ALL_CATEGORIES ? 1 : a.localeCompare(b, "pt-BR")));
  const initialFilters = getInitialFilters(params, categories);

  return (
    <CatalogView
      // Recria os filtros quando a busca ou a categoria do endereço mudam.
      key={`${initialFilters.search}|${initialFilters.category}`}
      products={products}
      categories={categories}
      initialFilters={initialFilters}
      whatsappNumber={getWhatsappNumber()}
    />
  );
}

function CatalogFallback() {
  return (
    <div role="status" className="flex flex-1 items-center justify-center bg-brand-linen py-24 text-charcoal-mid">
      Carregando peças…
    </div>
  );
}

export default function Catalog({ searchParams }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <StoreHeader title="Catálogo" />
      <main className="flex flex-1 flex-col">
        <Suspense fallback={<CatalogFallback />}>
          <CatalogContent searchParams={searchParams} />
        </Suspense>
      </main>
      <StoreFooter />
    </div>
  );
}
