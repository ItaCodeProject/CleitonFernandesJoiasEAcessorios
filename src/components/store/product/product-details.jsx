import { Check } from "lucide-react";

import { ProductGallery } from "@/components/store/product/product-gallery";
import { ProductPurchase } from "@/components/store/product/product-purchase";
import { formatPrice } from "@/lib/store/catalog";

const weightFormatter =
  new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 2,
  });

function getSpecs(product) {
  return [
    ["Material", product.material],
    [
      "Peso",
      product.weight
        ? `${weightFormatter.format(product.weight)} g`
        : null,
    ],
    ["Aro", product.hoop],
    ["Garantia", product.warranty],
  ].filter(([, value]) => value);
}

export function ProductDetails({
  product,
  whatsappNumber,
}) {
  const specs = getSpecs(product);
  const soldOut = product.stock <= 0;

  return (
    <div className='lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:px-16 lg:py-4'>
      <p className='hidden shrink-0 font-heading text-base text-charcoal-mid lg:block'>
        Cód. {product.code} ·{" "}
        {product.category}
      </p>
      <div className='lg:mt-3 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,550px)] lg:justify-between lg:gap-12'>
        <ProductGallery
          images={product.images ?? []}
          name={product.name}
        />

        <div className='bg-brand-linen px-4 pt-5 pb-8 lg:flex lg:min-h-0 lg:flex-col lg:justify-center lg:bg-transparent lg:p-0'>
          <p className='text-xs text-charcoal-mid lg:hidden'>
            Cód. {product.code} ·{" "}
            {product.category}
          </p>
          <div className='flex flex-col lg:flex-col-reverse'>
            <div>
              <h1 className='mt-1 font-baskerville text-xl font-bold lg:mt-3 lg:text-[3rem] lg:leading-tight'>
                {product.name}
              </h1>
              <p className='mt-1 font-heading text-xl font-bold lg:mt-3 lg:text-[2rem]'>
                {formatPrice(product.price)}
              </p>
            </div>
            <p
              className={`mt-2 inline-flex w-fit items-center gap-1.5 rounded-md border px-2 py-1 text-xs shadow-[0_0_6px_rgb(167_131_91/0.5)] lg:mt-0 lg:text-sm ${
                soldOut
                  ? "border-brand-charcoal bg-brand-charcoal font-semibold text-brand-yellow"
                  : "border-brand-ochre/60 bg-brand-linen text-charcoal-mid"
              }`}>
              {soldOut ? (
                "Esgotada"
              ) : (
                <>
                  <Check
                    className='size-3.5'
                    aria-hidden='true'
                  />
                  Em estoque ·{" "}
                  {product.stock}{" "}
                  {product.stock === 1
                    ? "unidade"
                    : "unidades"}
                </>
              )}
            </p>
          </div>

          {product.description ? (
            <p className='mt-3 max-w-md text-sm text-charcoal-mid lg:mt-4 lg:text-base lg:text-brand-charcoal'>
              {product.description}
            </p>
          ) : null}

          {specs.length > 0 ? (
            <dl className='-mx-4 mt-5 bg-brand-sand px-4 py-2 text-sm lg:mx-0 lg:mt-4 lg:rounded-lg lg:border lg:border-brand-ochre/40 lg:bg-brand-linen lg:px-5 lg:py-1.5'>
              {specs.map(
                ([label, value]) => (
                  <div
                    key={label}
                    className='flex justify-between gap-4 border-b border-brand-ochre/40 py-2.5 last:border-0 lg:py-2'>
                    <dt className='text-charcoal-mid'>
                      {label}
                    </dt>
                    <dd className='text-right'>
                      {value}
                    </dd>
                  </div>
                )
              )}
            </dl>
          ) : null}

          <div className='mt-5 lg:mt-5 lg:px-4'>
            <ProductPurchase
              product={product}
              whatsappNumber={whatsappNumber}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
