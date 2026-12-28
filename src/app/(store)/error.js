"use client";

import Link from "next/link";

// Mostrado quando uma página da loja falha (por exemplo, banco fora do ar).
export default function StoreError({ reset }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-brand-linen px-6 text-center">
      <p className="font-heading text-2xl font-semibold">Não foi possível carregar as peças</p>
      <p className="max-w-sm text-charcoal-mid">
        Tente de novo em instantes. Se continuar, fale com a loja pelo WhatsApp.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-12 items-center rounded-xl bg-brand-yellow px-6 font-semibold outline-none hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Tentar de novo
        </button>
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-xl bg-brand-charcoal px-6 font-semibold text-off-white outline-none hover:bg-brand-charcoal/85 focus-visible:ring-2 focus-visible:ring-brand-yellow"
        >
          Página inicial
        </Link>
      </div>
    </main>
  );
}
