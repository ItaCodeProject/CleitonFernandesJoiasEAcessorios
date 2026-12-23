"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

const AdminSearchContext = createContext(null);

/**
 * Liga a lupa do topo mobile ao campo de busca da página.
 * Guarda só se o campo está aberto; o texto buscado fica na URL (?q=).
 * Ao trocar de página, volta a fechado.
 */
export function AdminSearchProvider({ children }) {
  const pathname = usePathname();
  const [state, setState] = useState({ path: pathname, open: false });
  const open = state.path === pathname ? state.open : false;

  const value = useMemo(
    () => ({ open, setOpen: (next) => setState({ path: pathname, open: next }) }),
    [open, pathname]
  );

  return <AdminSearchContext.Provider value={value}>{children}</AdminSearchContext.Provider>;
}

export function useAdminSearch() {
  const context = useContext(AdminSearchContext);
  if (!context) {
    throw new Error("useAdminSearch deve ser usado dentro de AdminSearchProvider");
  }
  return context;
}
