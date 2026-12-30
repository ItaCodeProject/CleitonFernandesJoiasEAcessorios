"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

const AdminSearchContext = createContext(null);

/** Controla se o campo de busca do mobile está aberto. */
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
