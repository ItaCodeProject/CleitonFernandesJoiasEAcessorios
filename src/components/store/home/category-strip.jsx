import Image from "next/image";
import Link from "next/link";
import { Gem } from "lucide-react";

import aneis from "../../../../public/images/home/categoria-aneis.jpg";
import brincos from "../../../../public/images/home/categoria-brincos.jpg";
import colares from "../../../../public/images/home/categoria-colares.jpg";
import pulseiras from "../../../../public/images/home/categoria-pulseiras.jpg";
import relogios from "../../../../public/images/home/categoria-relogios.jpg";

// TODO: trocar pelas fotos oficiais (imagens provisórias tiradas do protótipo do Figma).
const categories = [
  { label: "Todas", href: "/catalog" },
  { label: "Anéis", image: aneis },
  { label: "Colares", image: colares },
  { label: "Brincos", image: brincos },
  { label: "Pulseiras", image: pulseiras },
  { label: "Relógios", image: relogios },
];

/** Atalhos de categoria: cada um abre o catálogo já filtrado. */
export function CategoryStrip() {
  return (
    <nav aria-label="Categorias" className="mt-3 bg-brand-linen lg:mt-4">
      <ul className="flex gap-4 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:justify-center lg:gap-20 lg:py-4">
        {categories.map(({ label, image, href }) => (
          <li key={label} className="shrink-0">
            <Link
              href={href ?? `/catalog?category=${encodeURIComponent(label)}`}
              className="group flex w-14 flex-col items-center gap-1.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring lg:w-[100px] lg:gap-2"
            >
              <span
                className={`relative flex size-14 items-center justify-center overflow-hidden rounded-full bg-photo shadow-[0_0_6px_rgb(167_131_91/0.7)] transition-transform group-hover:scale-105 lg:size-[100px] ${
                  image ? "" : "ring-2 ring-brand-yellow/70"
                }`}
              >
                {image ? (
                  <Image src={image} alt="" fill sizes="100px" className="object-cover" />
                ) : (
                  <Gem className="size-5 text-brand-ochre lg:size-7" strokeWidth={1.25} aria-hidden="true" />
                )}
              </span>
              <span className={`text-xs font-medium lg:text-sm ${image ? "" : "text-brand-ochre"}`}>
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
