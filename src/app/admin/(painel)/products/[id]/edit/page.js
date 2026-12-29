import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EditProductScreen } from "@/components/admin/products/edit-product-screen";
import { getAdminProductById } from "@/lib/admin/product-service";
import { PRODUCT_CATEGORIES } from "@/lib/admin/stock-constants";

export const metadata = { title: "Editar peça" };

// Busca a peça no Supabase a cada acesso (o formulário usa os dados salvos).
async function Form({ params }) {
  const { id } = await params;

  let product = null;
  let loadFailed = false;
  try {
    product = await getAdminProductById(id);
  } catch (error) {
    console.error("[admin/products] buscar peça", error);
    loadFailed = true;
  }

  return (
    <EditProductScreen
      key={id}
      product={product}
      loadFailed={loadFailed}
      categories={PRODUCT_CATEGORIES}
    />
  );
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
