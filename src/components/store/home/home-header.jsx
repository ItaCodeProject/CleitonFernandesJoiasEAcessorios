import Link from "next/link";

import { CartButton } from "@/components/store/cart/cart-button";
import { MobileMenu } from "@/components/store/home/mobile-menu";
import { SearchForm } from "@/components/store/home/search-form";
import { StoreLogo } from "@/components/store/store-logo";

/** Cabeçalho da página inicial: logo, busca e carrinho. */
export function HomeHeader() {
  return (
    <header>
      <div className='bg-brand-charcoal text-off-white'>
        <p className='hidden pt-1.5 text-center text-[0.6875rem] font-medium text-brand-yellow lg:block'>
          Atendimento pelo WhatsApp · escolha
          sua peça e fale direto com o
          vendedor
        </p>
        <div className='grid grid-cols-[2.75rem_1fr_2.75rem] items-center gap-4 px-2 py-2 lg:grid-cols-[auto_1fr_auto] lg:gap-10 lg:px-12 lg:pt-1 lg:pb-1'>
          <div className='lg:hidden'>
            <MobileMenu />
          </div>
          <Link
            href='/'
            aria-label='Cleiton Fernandes, página inicial'
            className='flex justify-self-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal'>
            <StoreLogo
              alt=''
              preload
              className='size-20 lg:size-28'
            />
          </Link>
          <SearchForm
            placeholder='Buscar peça ou código'
            className='hidden lg:block'
            inputClassName='h-9 border-0 text-sm'
          />
          <CartButton iconClassName='size-6 lg:size-7' />
        </div>
      </div>
      <div className='bg-brand-linen px-4 py-2 lg:hidden'>
        <SearchForm
          placeholder='Buscar por nome ou código da peça'
          inputClassName='h-10 text-sm'
        />
      </div>
    </header>
  );
}
