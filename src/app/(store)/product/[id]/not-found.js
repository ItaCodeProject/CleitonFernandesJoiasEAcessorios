import Link from "next/link";

import { StoreFooter } from "@/components/store/store-footer";
import { StoreHeader } from "@/components/store/store-header";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-brand-sand">
      <StoreHeader title="Detalhes da peça" backHref="/catalog" />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-20 text-center">
        <p className="font-heading text-2xl font-semibold">Peça não encontrada</p>
        <p className="text-charcoal-mid">Ela pode ter sido vendida ou retirada do catálogo.</p>
        <Link
          href="/catalog"
          className="mt-2 inline-flex h-12 items-center rounded-xl bg-brand-yellow px-6 font-semibold outline-none hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Ver catálogo
        </Link>
      </main>
      <StoreFooter />
    </div>
  );
}
