"use client";

import { createContext, useContext, useMemo, useState } from "react";

import { mockStockItems } from "@/lib/admin/mock-stock";

const ProductsStoreContext = createContext(null);

/**
 * Peças guardadas em memória no navegador, iniciadas com os dados de mock-stock.js.
 * Cadastrar, editar e excluir alteram só este estado.
 *
 * TODO(drizzle): trocar por leitura no servidor
 * (stock-service.js) + as server actions de products/actions.js.
 */
export function ProductsStoreProvider({ children }) {
  const [items, setItems] = useState(() => mockStockItems.map((item) => ({ ...item })));
  // Aviso mostrado no estoque depois de salvar/excluir ("Peça salva.").
  const [notice, setNotice] = useState(null);

  const value = useMemo(() => {
    const flash = (text) => setNotice({ id: Date.now(), text });

    return {
      items,
      notice,
      clearNotice: () => setNotice(null),

      getById: (id) => items.find((item) => item.id === String(id)) ?? null,

      /** Já existe OUTRA peça com esse código? */
      isCodeTaken: (code, exceptId) =>
        items.some((item) => item.code === code && item.id !== String(exceptId ?? "")),

      add(data) {
        const product = { ...data, id: crypto.randomUUID(), version: Date.now() };
        setItems((current) => [product, ...current]);
        flash(`Peça "${product.name}" cadastrada.`);
        return product;
      },

      update(id, data) {
        setItems((current) =>
          current.map((item) => (item.id === String(id) ? { ...item, ...data, id: item.id, version: Date.now() } : item))
        );
        flash(`Peça "${data.name}" atualizada.`);
      },

      remove(id) {
        const product = items.find((item) => item.id === String(id));
        setItems((current) => current.filter((item) => item.id !== String(id)));
        if (product) flash(`Peça "${product.name}" excluída.`);
      },
    };
  }, [items, notice]);

  return <ProductsStoreContext.Provider value={value}>{children}</ProductsStoreContext.Provider>;
}

export function useProductsStore() {
  const context = useContext(ProductsStoreContext);
  if (!context) {
    throw new Error("useProductsStore deve ser usado dentro de ProductsStoreProvider");
  }
  return context;
}

