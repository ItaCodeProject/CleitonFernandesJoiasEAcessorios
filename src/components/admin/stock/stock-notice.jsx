"use client";

import { Notice } from "@/components/admin/notice";
import { useProductsStore } from "@/components/admin/products-store";

/** Aviso depois de cadastrar, editar ou excluir uma peça. */
export function StockNotice() {
  const { notice, clearNotice } = useProductsStore();
  return <Notice notice={notice} onClose={clearNotice} />;
}
