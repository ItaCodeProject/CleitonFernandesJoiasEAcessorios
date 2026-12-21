import { CatalogView } from "@/components/store/catalog-view";
import { StoreFooter } from "@/components/store/store-footer";
import { StoreHeader } from "@/components/store/store-header";
import { mockProducts } from "@/lib/store/mock-products";

export const metadata = { title: "Catálogo | Cleiton Fernandes" };

export default function Catalog() {
  return (
    <div className="flex min-h-dvh flex-col">
      <StoreHeader title="Catálogo" />
      <main className="flex flex-1 flex-col">
        <CatalogView products={mockProducts} />
      </main>
      <StoreFooter />
    </div>
  );
}
