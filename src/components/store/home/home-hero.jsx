import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";

import { HeroCarousel } from "@/components/store/home/hero-carousel";
import { getHeroSlides } from "@/lib/store/storefront";

async function HeroMedia() {
  // Consulta o banco a cada visita, e não no build.
  await connection();
  const slides = await getHeroSlides(5);
  if (slides.length === 0) return null;
  return <HeroCarousel slides={slides} />;
}

export function HomeHero() {
  return (
    <section
      aria-labelledby='hero-titulo'
      className='mx-4 mt-3 pt-2 lg:pt-6 grid min-h-[232px] grid-cols-[1fr_46%] overflow-hidden rounded-xl bg-brand-charcoal text-off-white sm:min-h-[280px] lg:mx-4 lg:mt-4 lg:h-[clamp(520px,45.5vw,680px)] lg:min-h-0 lg:grid-cols-[48%_1fr]'>
      <div className='flex flex-col justify-center px-5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-16 xl:px-9'>
        <h1
          id='hero-titulo'
          className='font-heading text-lg leading-[1.05] font-bold min-[375px]:text-xl sm:text-3xl lg:text-5xl xl:text-[4.25rem]'>
          Brilho para <br />
          cada momento
        </h1>
        <p className='mt-3 max-w-md text-xs text-off-white/85 sm:text-sm lg:mt-8 lg:text-lg xl:text-[1.6875rem] xl:leading-snug'>
          Escolha a peça, veja o código e
          fale direto com o vendedor.
        </p>
        <Link
          href='/catalog'
          className='mt-4 inline-flex h-8 w-fit items-center rounded-lg bg-brand-yellow px-4 text-xs font-semibold text-brand-charcoal outline-none hover:bg-brand-yellow/85 focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal lg:mt-8 lg:h-12 lg:px-5 lg:text-xl'>
          Ver catálogo
        </Link>
      </div>
      <div className='relative min-h-36 overflow-hidden rounded-tl-[4.5rem] sm:rounded-tl-[7rem] lg:min-h-0 lg:rounded-tl-[10rem] xl:rounded-tl-[14rem]'>
        <Suspense fallback={null}>
          <HeroMedia />
        </Suspense>
      </div>
    </section>
  );
}
