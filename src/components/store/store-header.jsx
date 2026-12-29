import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { CartButton } from "@/components/store/cart/cart-button";

/** Cabeçalho das páginas internas da loja: voltar, título e carrinho. */
export function StoreHeader({ title, backHref = "/" }) {
  return (
    <header className="grid h-14 shrink-0 grid-cols-[2.75rem_1fr_2.75rem] items-center bg-brand-charcoal px-2 text-off-white lg:h-[76px] lg:px-4">
      <Link
        href={backHref}
        aria-label="Voltar"
        className="inline-flex size-11 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow lg:-ml-3"
      >
        <ChevronLeft className="size-6 lg:size-8" strokeWidth={1.75} aria-hidden="true" />
      </Link>
      <h1 className="text-center font-heading text-lg font-semibold lg:text-[2.25rem] lg:leading-none">
        {title}
      </h1>
      <CartButton iconClassName="lg:size-8" />
    </header>
  );
}
