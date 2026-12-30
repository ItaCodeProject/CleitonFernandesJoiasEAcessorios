"use client";

import { StockEmpty, StockEmptyLink } from "@/components/admin/stock/stock-empty";
import { ProductForm } from "./product-form";

/** Tela de edição: mostra a peça buscada no Supabase ou o aviso de não encontrada. */
export function EditProductScreen({ product, loadFailed = false, categories }) {
  if (loadFailed) {
    return (
      <div className="flex-1 bg-card p-4 lg:max-w-3xl lg:flex-none lg:bg-transparent lg:p-0">
        <StockEmpty
          title="Não foi possível carregar a peça"
          description="Confira a conexão com o Supabase e tente novamente."
        >
          <StockEmptyLink href="/admin/stock">Voltar ao estoque</StockEmptyLink>
        </StockEmpty>
      </div>
    );
  }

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
  return (
    <ProductForm
      key={`${product.id}-${product.version ?? 0}`}
      categories={categories}
      product={product}
    />
  );
}
