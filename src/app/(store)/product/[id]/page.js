import { notFound } from "next/navigation";

import { ProductDetails } from "@/components/store/product/product-details";
import { StoreFooter } from "@/components/store/store-footer";
import { StoreHeader } from "@/components/store/store-header";
import { getStoreProduct, getWhatsappNumber } from "@/lib/store/storefront";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getStoreProduct(id);
  return { title: product ? `${product.name} | Cleiton Fernandes` : "Peça não encontrada | Cleiton Fernandes" };
}

export default async function Product({ params }) {
  const { id } = await params;
  const product = await getStoreProduct(id);
  if (!product) notFound();

  return (
    <div className="flex min-h-dvh flex-col bg-brand-sand">
      <StoreHeader title="Detalhes da peça" backHref="/catalog" />
      <main className="flex-1">
        <ProductDetails product={product} whatsappNumber={getWhatsappNumber()} />
      </main>
      <StoreFooter />
    </div>
  );
}
