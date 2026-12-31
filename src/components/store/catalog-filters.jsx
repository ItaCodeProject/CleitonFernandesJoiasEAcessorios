"use client";

import { PriceRange } from "@/components/store/price-range";
import {
  CATEGORIES,
  MATERIALS,
} from "@/lib/store/catalog";
import { cn } from "@/lib/utils";

const titleClassName =
  "text-2xl font-bold text-brand-charcoal lg:text-[2rem] lg:leading-tight";

/** Categorias em faixa horizontal (celular e tablet). */
export function CategoryChips({
  categories = CATEGORIES,
  value,
  onChange,
}) {
  return (
    <div
      role='group'
      aria-label='Categoria'
      className='flex gap-2 overflow-x-auto px-4 py-4 [scrollbar-width:none] lg:hidden'>
      {categories.map((category) => (
        <button
          key={category}
          type='button'
          aria-pressed={value === category}
          onClick={() => onChange(category)}
          className={cn(
            "h-9 shrink-0 rounded-full border-brand-ochre border-[.1px] px-4 text-sm font-medium shadow-[0_0_6px_rgb(167_131_91/0.7)] outline-none focus-visible:ring-2 focus-visible:ring-ring",
            value === category
              ? "bg-brand-ochre text-light-gray"
              : "bg-brand-sand text-brand-charcoal"
          )}>
          {category}
        </button>
      ))}
    </div>
  );
}

/**
 * Painel de filtros. No desktop é a coluna lateral, sempre visível;
 * no celular abre pelo botão "Filtrar" e não repete as categorias.
 */
export function CatalogFilters({
  id,
  open,
  filters,
  categories = CATEGORIES,
  bounds,
  onChange,
}) {
  function toggleMaterial(material) {
    const materials =
      filters.materials.includes(material)
        ? filters.materials.filter(
            (item) => item !== material
          )
        : [...filters.materials, material];
    onChange({ materials });
  }

  return (
    <aside
      id={id}
      aria-label='Filtros'
      className={cn(
        "rounded-lg border border-brand-ochre/40 bg-brand-linen p-5 lg:block lg:self-start lg:bg-brand-sand lg:px-6",
        !open && "hidden"
      )}>
      <section className='mb-8 hidden border-b border-brand-ochre pb-2 lg:block'>
        <h2 className={cn(titleClassName)}>
          Categoria
        </h2>
        <div className='mt-2 flex flex-col gap-2'>
          {categories.map((category) => (
            <button
              key={category}
              type='button'
              aria-pressed={
                filters.category === category
              }
              onClick={() =>
                onChange({ category })
              }
              className={cn(
                "h-[34px] rounded-full border border-brand-ochre text-[0.8125rem] shadow-[0_0_5px_rgb(167_131_91/0.6)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filters.category === category
                  ? "bg-brand-ochre font-medium text-light-gray"
                  : "bg-brand-linen text-charcoal-mid hover:bg-brand-sand/20"
              )}>
              {category}
            </button>
          ))}
        </div>
      </section>

      <fieldset className='mb-6 border-b border-brand-ochre pb-2 lg:mb-8'>
        <legend className={titleClassName}>
          Material
        </legend>
        {MATERIALS.map((material) => {
          const checked =
            filters.materials.includes(
              material
            );
          return (
            <label
              key={material}
              className={cn(
                "flex min-h-8 w-fit cursor-pointer items-center gap-1.5 pl-1 font-semibold lg:min-h-7",
                checked
                  ? "text-brand-yellow"
                  : "text-charcoal-mid"
              )}>
              <input
                type='checkbox'
                checked={checked}
                onChange={() =>
                  toggleMaterial(material)
                }
                className='size-3 appearance-none rounded-[3px] border border-silver bg-light-gray outline-none checked:border-brand-yellow checked:bg-brand-yellow focus-visible:ring-2 focus-visible:ring-ring'
              />
              {material}
            </label>
          );
        })}
      </fieldset>

      <section>
        <h2 className={titleClassName}>
          Preço
        </h2>
        <PriceRange
          bounds={bounds}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onChange={onChange}
        />
      </section>
    </aside>
  );
}
