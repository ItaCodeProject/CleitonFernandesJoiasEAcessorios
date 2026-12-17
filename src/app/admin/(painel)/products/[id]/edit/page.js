import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EditProductScreen } from "@/components/admin/products/edit-product-screen";
import { getStockCategories } from "@/lib/admin/stock-service";

export const metadata = { title: "Editar peça" };

// A peça vem do estado em memória do navegador (EditProductScreen).
// TODO(drizzle): buscar com getProductById(id) aqui no servidor e chamar notFound() se não existir.
async function Form({ params }) {
  const [{ id }, categories] = await Promise.all([params, getStockCategories()]);
  return <EditProductScreen key={id} id={id} categories={categories} />;
}

export default function EditProduct({ params }) {
  return (
    <div className="flex flex-1 flex-col lg:flex-none lg:gap-6">
      <AdminPageHeader title="Editar peça" />
      <Suspense fallback={<div className="flex-1 bg-card" aria-busy="true" />}>
        <Form params={params} />
      </Suspense>
    </div>
  );
}
