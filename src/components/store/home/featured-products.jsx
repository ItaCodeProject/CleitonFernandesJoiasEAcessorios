import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/store/product-card";
import {
  getFeaturedProducts,
  getWhatsappNumber,
} from "@/lib/store/storefront";

export async function FeaturedProducts() {
  // Consulta o banco a cada visita, e não no build.
  await connection();
  const products =
    await getFeaturedProducts(8);
  const whatsappNumber = getWhatsappNumber();

  if (products.length === 0) {
    return (
      <p className='py-10 text-center text-charcoal-mid'>
        Novas peças em breve.
      </p>
    );
  }

  return (
    // No celular o protótipo mostra 6 destaques; no desktop, 8.
    <ul className='grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10 max-lg:[&>li:nth-child(n+7)]:hidden'>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            whatsappNumber={whatsappNumber}
          />
        </li>
      ))}
    </ul>
  );
}

export function FeaturedHeader() {
  return (
    <div className='mb-5 flex items-end justify-between border-b border-brand-ochre/60 pb-2 lg:mb-8'>
      <h2
        id='destaques-titulo'
        className='font-heading text-lg font-medium lg:text-3xl'>
        Destaques
      </h2>
      <Link
        href='/catalog'
        className='inline-flex items-center gap-1 rounded text-sm text-charcoal-mid outline-none hover:text-brand-charcoal hover:underline focus-visible:ring-2 focus-visible:ring-ring'>
        <span className='lg:hidden'>
          Ver tudo
        </span>
        <span className='hidden lg:inline'>
          Ver todo o catálogo
        </span>
        <ArrowRight
          className='hidden size-4 lg:inline'
          aria-hidden='true'
        />
      </Link>
    </div>
  );
}
