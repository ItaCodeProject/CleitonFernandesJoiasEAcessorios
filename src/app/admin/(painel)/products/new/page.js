import { Suspense } from "react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProductForm } from "@/components/admin/products/product-form";
import { getStockCategories } from "@/lib/admin/stock-service";

export const metadata = { title: "Nova peça" };

async function Form() {
  return <ProductForm categories={await getStockCategories()} />;
}

export default function NewProduct() {
  return (
    <div className="flex flex-1 flex-col lg:flex-none lg:gap-6">
      <AdminPageHeader title="Nova peça" />
      <Suspense fallback={<div className="flex-1 bg-card" aria-busy="true" />}>
        <Form />
      </Suspense>
    </div>
  );
}
