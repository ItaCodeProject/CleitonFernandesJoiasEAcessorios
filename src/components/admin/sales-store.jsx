"use client";

import { createContext, useContext, useMemo, useState } from "react";

import mockSales from "@/lib/admin/orders.json";

const SalesStoreContext = createContext(null);

/** Guarda as vendas em memória no navegador. */
// TODO: ler e salvar no banco.
export function SalesStoreProvider({ children }) {
  const [sales, setSales] = useState(mockSales);
  const [notice, setNotice] = useState(null);

  const value = useMemo(
    () => ({
      sales,
      notice,
      clearNotice: () => setNotice(null),

      update(id, data) {
        setSales((current) =>
          current.map((sale) => (sale.id === id ? { ...sale, ...data, updatedAt: new Date().toISOString() } : sale))
        );
        setNotice({ id: Date.now(), text: `Venda de ${data.customerName} atualizada.` });
      },
    }),
    [sales, notice]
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
