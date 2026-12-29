import Link from "next/link";

import { CartButton } from "@/components/store/cart/cart-button";
import { MobileMenu } from "@/components/store/home/mobile-menu";
import { SearchForm } from "@/components/store/home/search-form";
import { StoreLogo } from "@/components/store/store-logo";

/** Cabeçalho da página inicial: logo, busca e carrinho. */
export function HomeHeader() {
  return (
    <header>
      <div className="bg-brand-charcoal text-off-white">
        <p className="hidden pt-2 text-center text-xs font-medium text-brand-yellow lg:block">
          Atendimento pelo WhatsApp · escolha sua peça e fale direto com o vendedor
        </p>
        <div className="grid grid-cols-[2.75rem_1fr_2.75rem] items-center gap-4 px-2 py-3 lg:grid-cols-[auto_1fr_auto] lg:gap-12 lg:px-14 lg:pt-3 lg:pb-5">
          <div className="lg:hidden">
            <MobileMenu />
          </div>
          <Link
            href="/"
            aria-label="Cleiton Fernandes, página inicial"
            className="justify-self-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
          >
            <StoreLogo nameClassName="text-[1.875rem] lg:text-[2rem]" />
          </Link>
          <SearchForm
            placeholder="Buscar peça ou código"
            className="hidden lg:block"
            inputClassName="h-10 border-0 text-sm"
          />
          <CartButton iconClassName="size-7 lg:size-8" />
        </div>
      </div>
      <div className="bg-brand-linen px-4 py-2.5 lg:hidden">
        <SearchForm placeholder="Buscar por nome ou código da peça" />
      </div>
    </header>
  );
}
