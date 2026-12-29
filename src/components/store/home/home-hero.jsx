import Image from "next/image";
import Link from "next/link";

import heroImage from "../../../../public/images/home/hero.jpg";

// TODO: trocar pela foto oficial da loja (imagem provisória tirada do protótipo do Figma).
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="mx-4 mt-2 grid grid-cols-[1fr_44%] overflow-hidden rounded-2xl bg-brand-charcoal text-off-white lg:mx-4 lg:mt-2 lg:grid-cols-[48%_1fr]"
    >
      <div className="flex flex-col justify-center px-6 py-6 lg:px-8 lg:py-16 xl:px-9">
        <h1
          id="hero-titulo"
          className="font-baskerville text-xl leading-tight font-bold sm:text-3xl lg:text-5xl xl:text-[4.25rem] xl:leading-[1.15]"
        >
          Brilho para <br />
          cada momento
        </h1>
        <p className="mt-3 max-w-md text-xs text-off-white/85 sm:text-sm lg:mt-8 lg:text-lg xl:text-[1.6875rem] xl:leading-snug">
          Escolha a peça, veja o código e fale direto com o vendedor.
        </p>
        <Link
          href="/catalog"
          className="mt-4 inline-flex h-8 w-fit items-center rounded-lg bg-brand-yellow px-4 text-xs font-semibold text-brand-charcoal outline-none hover:bg-brand-yellow/85 focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal lg:mt-8 lg:h-12 lg:px-5 lg:text-xl"
        >
          Ver catálogo
        </Link>
      </div>
      <div className="relative min-h-36 overflow-hidden rounded-tl-[3rem] lg:mt-9 lg:min-h-[420px] lg:rounded-tl-[18rem]">
        <Image
          src={heroImage}
          alt="Colar dourado com pingente de gota cravejado"
          fill
          priority
          sizes="(min-width: 1024px) 52vw, 44vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
