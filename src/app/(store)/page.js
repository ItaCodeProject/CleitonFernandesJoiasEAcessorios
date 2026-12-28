import { Suspense } from "react";

import { CategoryStrip } from "@/components/store/home/category-strip";
import { FeaturedHeader, FeaturedProducts } from "@/components/store/home/featured-products";
import { HomeHeader } from "@/components/store/home/home-header";
import { HomeHero } from "@/components/store/home/home-hero";
import { HowToBuy } from "@/components/store/home/how-to-buy";
import { StoreFooter } from "@/components/store/store-footer";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-brand-linen">
      <HomeHeader />
      <main className="flex-1">
        <HomeHero />
        <CategoryStrip />
        <section
          aria-labelledby="destaques-titulo"
          className="bg-brand-sand px-4 pt-4 pb-8 lg:bg-brand-linen lg:px-[120px] lg:pt-10 lg:pb-12"
        >
          <FeaturedHeader />
          <Suspense
            fallback={
              <p role="status" className="py-16 text-center text-charcoal-mid">
                Carregando destaques…
              </p>
            }
          >
            <FeaturedProducts />
          </Suspense>
        </section>
        <HowToBuy />
      </main>
      <StoreFooter />
    </div>
  );
}
