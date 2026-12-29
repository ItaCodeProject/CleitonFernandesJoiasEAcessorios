import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Gem } from "lucide-react";

import { getCategoryCovers } from "@/lib/store/storefront";

function CategoryItem({ label, image, href }) {
  return (
    <li className='shrink-0'>
      <Link
        href={
          href ??
          `/catalog?category=${encodeURIComponent(label)}`
        }
        className='group flex w-14 flex-col items-center gap-1.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring lg:w-20 lg:gap-2'>
        <span
          className={`relative flex size-14 items-center justify-center overflow-hidden rounded-full bg-photo shadow-[0_0_6px_rgb(167_131_91/0.7)] lg:size-20 ${
            image
              ? ""
              : "ring-2 ring-brand-yellow/70"
          }`}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element -- fotos externas vindas do cadastro de produtos
            <img
              src={image}
              alt=''
              loading='lazy'
              className='size-full object-cover'
            />
          ) : (
            <Gem
              className='size-5 text-brand-ochre lg:size-6'
              strokeWidth={1.25}
              aria-hidden='true'
            />
          )}
        </span>
        <span
          className={`text-xs font-medium lg:text-[0.8125rem] ${image ? "" : "text-brand-ochre"}`}>
          {label}
        </span>
      </Link>
    </li>
  );
}

async function DynamicCategories() {
  // Consulta o banco a cada visita, e não no build.
  await connection();
  const categories = await getCategoryCovers();

  return categories.map(({ category, image }) => (
    <CategoryItem
      key={category}
      label={category}
      image={image}
    />
  ));
}

/** Atalhos de categoria: cada um abre o catálogo já filtrado. */
export function CategoryStrip() {
  return (
    <nav
      aria-label='Categorias'
      className='mt-3 bg-brand-linen lg:mt-4'>
      <ul className='flex gap-4 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:justify-center lg:gap-16 lg:pb-3 lg:pt-8'>
        <CategoryItem
          label='Todas'
          href='/catalog'
        />
        <Suspense fallback={null}>
          <DynamicCategories />
        </Suspense>
      </ul>
    </nav>
  );
}
