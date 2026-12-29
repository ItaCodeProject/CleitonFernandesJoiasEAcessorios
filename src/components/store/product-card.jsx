import Image from "next/image";
import Link from "next/link";
import { Gem } from "lucide-react";

import { WhatsAppIcon } from "@/components/store/brand-icons";
import { formatPrice } from "@/lib/store/catalog";
import { getWhatsAppUrl } from "@/lib/store/contact";

export function ProductCard({ product }) {
  const { id, code, name, price, quantity, photos } = product;
  const message = `Olá! Tenho interesse na peça ${name} (cód. ${code}).`;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ochre bg-brand-linen shadow-[0_0_8px_rgb(167_131_91/0.6)] focus-within:ring-2 focus-within:ring-ring lg:bg-brand-sand">
      <div className="relative flex aspect-[17/15] items-center justify-center bg-photo lg:aspect-[265/260]">
        {photos.length > 0 ? (
          <Image
            src={photos[0]}
            alt=""
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
          />
        ) : (
          <Gem className="size-11 text-brand-ochre lg:size-16" strokeWidth={1} aria-hidden="true" />
        )}
        {quantity <= 0 ? (
          <span className="absolute top-3 left-3 rounded-md bg-brand-charcoal px-2 py-1 text-xs font-semibold text-brand-yellow">
            Esgotada
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3 lg:p-4">
        <p className="font-outfit text-xs text-charcoal-mid lg:font-sans">Cód. {code}</p>
        <h2 className="mt-1 font-baskerville text-[0.9375rem] leading-snug lg:font-sans lg:text-base lg:font-medium">
          {/* O link cobre o card inteiro; o botão fica por cima. */}
          <Link
            href={`/product/${id}`}
            className="outline-none after:absolute after:inset-0 hover:underline"
          >
            {name}
          </Link>
        </h2>
        <p className="mt-auto pt-1.5 font-outfit text-xl font-medium lg:font-heading lg:text-[1.375rem] lg:font-bold">
          {formatPrice(price)}
        </p>
        <a
          href={getWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Tenho interesse em ${name}, abrir WhatsApp`}
          className="relative z-10 mt-1.5 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-brand-yellow font-outfit text-[0.8125rem] font-semibold whitespace-nowrap transition-colors outline-none max-[359px]:gap-1 max-[359px]:text-[0.6875rem] hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring lg:gap-2 lg:font-sans lg:text-sm"
        >
          <WhatsAppIcon className="size-4 shrink-0 lg:size-[1.125rem]" />
          Tenho interesse
        </a>
      </div>
    </article>
  );
}
