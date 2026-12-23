import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EditProductScreen } from "@/components/admin/products/edit-product-screen";
import { PRODUCT_CATEGORIES } from "@/lib/admin/stock-constants";

export const metadata = { title: "Editar peça" };

// TODO: buscar a peça no banco.
async function Form({ params }) {
  const { id } = await params;
  return <EditProductScreen key={id} id={id} categories={PRODUCT_CATEGORIES} />;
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
