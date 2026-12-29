"use client";

import { createContext, useContext, useMemo, useState } from "react";

const SalesStoreContext = createContext(null);

/** Vendas carregadas do Supabase (pelo layout do painel) e aviso de edição. */
export function SalesStoreProvider({ initialSales = [], loadError = null, children }) {
  const [sales, setSales] = useState(initialSales);
  const [notice, setNotice] = useState(null);

  const value = useMemo(
    () => ({
      sales,
      loadError,
      notice,
      clearNotice: () => setNotice(null),

      update(id, changes) {
        // Os itens do pedido não são editados nesta tela; preserva os já carregados.
        setSales((current) =>
          current.map((sale) => (sale.id === id ? { ...sale, ...changes, items: sale.items } : sale))
        );
        setNotice({ id: Date.now(), text: `Venda de ${changes.customerName} atualizada.` });
      },
    }),
    [sales, notice, loadError]
  );

  return <SalesStoreContext.Provider value={value}>{children}</SalesStoreContext.Provider>;
}

export function useSalesStore() {
  const context = useContext(SalesStoreContext);
  if (!context) {
    throw new Error("useSalesStore deve ser usado dentro de SalesStoreProvider");
  }
  return context;
}
