import Link from "next/link";
import { ChevronLeft, ShoppingBag } from "lucide-react";

/** Cabeçalho das páginas internas da loja: voltar, título e carrinho. */
export function StoreHeader({ title, backHref = "/" }) {
  return (
    <header className="grid h-16 grid-cols-[2.75rem_1fr_2.75rem] items-center bg-brand-charcoal px-2 text-off-white lg:h-[99px] lg:px-4">
      <Link
        href={backHref}
        aria-label="Voltar"
        className="inline-flex size-11 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow lg:-ml-3"
      >
        <ChevronLeft className="size-7 lg:size-9" strokeWidth={1.75} aria-hidden="true" />
      </Link>
      <h1 className="text-center font-heading text-xl font-semibold lg:text-[3.75rem] lg:leading-none">
        {title}
      </h1>
      {/* TODO: abrir o carrinho e mostrar a quantidade quando a tela de carrinho existir. */}
      <button
        type="button"
        disabled
        aria-label="Carrinho (em breve)"
        className="inline-flex size-11 items-center justify-center"
      >
        <ShoppingBag className="size-6 lg:size-9" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </header>
  );
}
