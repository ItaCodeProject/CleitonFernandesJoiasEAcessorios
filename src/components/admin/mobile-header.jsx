"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MenuIcon, SearchIcon, XIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AdminNav } from "./admin-nav";
import { BrandLogo } from "./brand-logo";
import { LogoutButton } from "./logout-button";
import { useAdminSearch } from "./admin-search";
import { getPageTitle, getSearchLabel, getSubPage } from "./nav";

/** Barra superior e menu lateral do mobile. */
export function MobileHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { open: searchOpen, setOpen: setSearchOpen } = useAdminSearch();
  const searchLabel = getSearchLabel(pathname);
  const subPage = getSubPage(pathname);

  function toggleSearch() {
    setSearchOpen(!searchOpen);
    // Limpa o texto buscado ao fechar a busca.
    const params = new URLSearchParams(window.location.search);
    if (!searchOpen || !params.has("q")) return;
    params.delete("q");
    params.delete("page");
    router.replace(params.size ? `${pathname}?${params}` : pathname, { scroll: false });
  }

  return (
    <header className="sticky top-0 z-40 bg-brand-charcoal pt-[env(safe-area-inset-top)] text-brand-linen lg:hidden">
      <div className="grid h-16 grid-cols-[2.75rem_1fr_2.75rem] items-center px-3">
        {subPage ? (
          <Link
            href={subPage.backHref}
            aria-label="Voltar"
            className="inline-flex size-11 items-center justify-center rounded-lg text-white transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-yellow"
          >
            <ArrowLeft className="size-6" aria-hidden="true" />
          </Link>
        ) : (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Abrir menu"
            className="inline-flex size-11 items-center justify-center rounded-lg text-white transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-yellow"
          >
            <MenuIcon className="size-6" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="lg:hidden">
            <SheetTitle className="sr-only">Menu do painel</SheetTitle>
            <div className="flex flex-1 flex-col gap-8 overflow-y-auto px-6 pt-12 pb-6">
              <div className="flex justify-center">
                <BrandLogo />
              </div>
              <AdminNav onNavigate={() => setOpen(false)} />
              <div className="mt-auto border-t border-sidebar-border pt-4">
                <LogoutButton />
              </div>
            </div>
          </SheetContent>
        </Sheet>
        )}

        <div className="text-center">
          <p className="text-[0.6875rem] font-semibold tracking-[0.18em] text-brand-yellow uppercase">
            Painel do atendente
          </p>
          <p className="font-heading text-lg leading-tight font-semibold text-white">
            {getPageTitle(pathname)}
          </p>
        </div>
        {searchLabel ? (
          <button
            type="button"
            onClick={toggleSearch}
            aria-label={searchOpen ? "Fechar busca" : searchLabel}
            aria-expanded={searchOpen}
            className="inline-flex size-11 items-center justify-center rounded-lg text-white transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-yellow"
          >
            {searchOpen ? (
              <XIcon className="size-5" aria-hidden="true" />
            ) : (
              <SearchIcon className="size-5" aria-hidden="true" />
            )}
          </button>
        ) : (
          <div aria-hidden="true" />
        )}
      </div>
    </header>
  );
}
