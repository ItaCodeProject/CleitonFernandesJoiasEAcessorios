"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MenuIcon, SearchIcon, XIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AdminNav } from "./admin-nav";
import { BrandLogo } from "./brand-logo";
import { LogoutButton } from "./logout-button";
import { useAdminSearch } from "./admin-search";
import { getPageTitle, getSubPage, isSearchable } from "./nav";

/** Barra superior + menu em drawer. Só aparece abaixo de lg. */
export function MobileHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { open: searchOpen, setOpen: setSearchOpen } = useAdminSearch();
  const searchable = isSearchable(pathname);
  const subPage = getSubPage(pathname);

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
        {searchable ? (
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "Fechar busca" : "Buscar peças"}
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
