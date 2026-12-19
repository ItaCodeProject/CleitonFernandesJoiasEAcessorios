import { Suspense } from "react";

import { AdminNav } from "./admin-nav";
import { BrandLogo } from "./brand-logo";
import { LogoutButton } from "./logout-button";

/** Menu lateral fixo do desktop (a partir de lg). No mobile vira o drawer do MobileHeader. */
export function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col gap-8 overflow-y-auto bg-sidebar px-6 pt-8 pb-6 text-sidebar-foreground lg:flex">
      <div className="flex justify-center">
        <BrandLogo />
      </div>
      {/* usePathname() em rotas dinâmicas (ex.: /products/[id]/edit) exige Suspense */}
      <Suspense fallback={<div className="h-48" aria-hidden="true" />}>
        <AdminNav />
      </Suspense>
      <div className="mt-auto border-t border-sidebar-border pt-4">
        <LogoutButton />
      </div>
    </aside>
  );
}
