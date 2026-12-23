"use client";

import Link from "next/link";

import { useProductsStore } from "@/components/admin/products-store";
import { StockEmpty } from "@/components/admin/stock/stock-empty";
import { ProductForm } from "./product-form";

/**
 * Tela de edição: busca a peça no estado em memória e abre o formulário.
 */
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
          <Link
            href="/admin/stock"
            className="mt-2 rounded-lg bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-brand-linen outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Voltar ao estoque
          </Link>
        </StockEmpty>
      </div>
    );
  }

  // A `key` faz o formulário recarregar com os dados novos depois de salvar.
  return <ProductForm key={`${product.id}-${product.version ?? 0}`} categories={categories} product={product} />;
}
