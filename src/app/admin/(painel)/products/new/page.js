import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProductForm } from "@/components/admin/products/product-form";
import { PRODUCT_CATEGORIES } from "@/lib/admin/stock-constants";

export const metadata = { title: "Nova peça" };

export default function NewProduct() {
  return (
    <div className="flex flex-1 flex-col lg:flex-none lg:gap-6">
      <AdminPageHeader title="Nova peça" />
      <ProductForm categories={PRODUCT_CATEGORIES} />
    </div>
  );
}
