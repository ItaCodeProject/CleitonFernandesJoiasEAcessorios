"use client";

import { useState } from "react";

import { ProductImage } from "@/components/store/product-image";
import { cn } from "@/lib/utils";

/** Foto principal e miniaturas (quando a peça tem mais de uma foto). */
export function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div>
      <ProductImage
        src={current}
        alt={current ? `${name}, foto ${index + 1} de ${images.length}` : ""}
        className="aspect-square w-full lg:rounded-[2.5rem]"
        iconClassName="size-16 lg:size-24"
      />
      {images.length > 1 ? (
        <div role="group" aria-label="Fotos da peça" className="mt-3 flex justify-center gap-2 px-4 lg:justify-start lg:px-0">
          {images.map((image, imageIndex) => (
            <button
              key={image}
              type="button"
              aria-label={`Ver foto ${imageIndex + 1}`}
              aria-pressed={imageIndex === index}
              onClick={() => setIndex(imageIndex)}
              className={cn(
                "size-14 overflow-hidden rounded-lg border-2 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                imageIndex === index ? "border-brand-yellow" : "border-transparent"
              )}
            >
              <ProductImage src={image} className="size-full" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
