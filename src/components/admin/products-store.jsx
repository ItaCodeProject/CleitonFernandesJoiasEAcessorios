"use client";

import { createContext, useContext, useMemo, useState } from "react";

const ProductsStoreContext = createContext(null);

/** Peças carregadas do Supabase (pelo layout do painel) e avisos de salvar/excluir. */
export function ProductsStoreProvider({ initialProducts = [], children }) {
  const [items, setItems] = useState(initialProducts);
  // Aviso mostrado no estoque depois de salvar ou excluir.
  const [notice, setNotice] = useState(null);

  const value = useMemo(() => {
    const flash = (text) => setNotice({ id: Date.now(), text });

    return {
      items,
      notice,
      clearNotice: () => setNotice(null),

      getById: (id) => items.find((item) => item.id === String(id)) ?? null,

      add(product) {
        setItems((current) => [product, ...current.filter((item) => item.id !== product.id)]);
        flash(`Peça "${product.name}" cadastrada.`);
      },

      update(id, product) {
        setItems((current) => current.map((item) => (item.id === String(id) ? product : item)));
        flash(`Peça "${product.name}" atualizada.`);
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
