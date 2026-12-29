"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;

/** Fotos da hero: passam sozinhas e também podem ser trocadas pelos indicadores. */
export function HeroCarousel({ slides }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [active, slides.length]);

  return (
    <div className="relative size-full">
      {slides.map((slide, index) => (
        // eslint-disable-next-line @next/next/no-img-element -- fotos externas vindas do cadastro de produtos
        <img
          key={`${slide.src}-${index}`}
          src={slide.src}
          alt={slide.alt}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "low"}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-700",
            index === active ? "opacity-100" : "opacity-0"
          )}
        />
      ))}

      {slides.length > 1 ? (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5 lg:bottom-4 lg:gap-2">
          {slides.map((slide, index) => (
            <button
              key={`${slide.src}-dot-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Mostrar imagem ${index + 1} de ${slides.length}: ${slide.alt}`}
              aria-current={index === active ? "true" : undefined}
              className={cn(
                "relative size-1.5 rounded-full shadow-[0_1px_3px_rgb(30_30_28/0.45)] outline-none transition-colors after:absolute after:-inset-2 after:content-[''] focus-visible:ring-2 focus-visible:ring-brand-charcoal lg:size-2",
                index === active ? "bg-brand-yellow" : "bg-off-white/80 hover:bg-off-white"
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
