import Link from "next/link";

import { WhatsAppIcon } from "@/components/store/brand-icons";
import { ProductImage } from "@/components/store/product-image";
import { formatPrice } from "@/lib/store/catalog";
import { getWhatsAppUrl } from "@/lib/store/contact";

export function ProductCard({ product, whatsappNumber }) {
  const { id, code, name, price, stock, images } = product;
  const message = `Olá! Tenho interesse na peça ${name} (cód. ${code}).`;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ochre bg-brand-linen shadow-[0_0_8px_rgb(167_131_91/0.6)] focus-within:ring-2 focus-within:ring-ring lg:bg-brand-sand">
      <div className="relative">
        <ProductImage
          src={images?.[0]}
          className="aspect-[17/15] lg:aspect-[265/260]"
          iconClassName="lg:size-16"
        />
        {stock <= 0 ? (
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
          href={getWhatsAppUrl(message, whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Tenho interesse em ${name}, abrir WhatsApp`}
          className="relative z-10 mt-1.5 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-brand-yellow font-outfit text-[0.8125rem] font-semibold whitespace-nowrap transition-colors outline-none hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring max-[359px]:gap-1 max-[359px]:text-[0.6875rem] lg:gap-2 lg:font-sans lg:text-sm"
        >
          <WhatsAppIcon className="size-4 shrink-0 lg:size-[1.125rem]" />
          Tenho interesse
        </a>
      </div>
    </article>
  );
}
