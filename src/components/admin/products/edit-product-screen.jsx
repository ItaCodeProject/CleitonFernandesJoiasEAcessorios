"use client";

import { useProductsStore } from "@/components/admin/products-store";
import { StockEmpty, StockEmptyLink } from "@/components/admin/stock/stock-empty";
import { ProductForm } from "./product-form";

/** Tela de edição: busca a peça e abre o formulário. */
export function EditProductScreen({ id, categories }) {
  const store = useProductsStore();
  const product = store.getById(id);

  if (!product) {
    return (
      <div className="flex-1 bg-card p-4 lg:max-w-3xl lg:flex-none lg:bg-transparent lg:p-0">
        <StockEmpty
          title="Peça não encontrada"
          description="Ela pode ter sido excluída. Volte ao estoque para ver as peças cadastradas."
        >
          <StockEmptyLink href="/admin/stock">Voltar ao estoque</StockEmptyLink>
        </StockEmpty>
      </div>
    );
  }

  // A `key` recarrega o formulário com os dados novos depois de salvar.
  return <ProductForm key={`${product.id}-${product.version ?? 0}`} categories={categories} product={product} />;
}
