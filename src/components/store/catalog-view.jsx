"use client";

import { useRef, useState } from "react";
import {
  ChevronDown,
  ListFilter,
  Search,
} from "lucide-react";

import {
  CatalogFilters,
  CategoryChips,
} from "@/components/store/catalog-filters";
import { CatalogPagination } from "@/components/store/catalog-pagination";
import { ProductCard } from "@/components/store/product-card";
import {
  CATEGORIES,
  filterProducts,
  getPriceBounds,
  INITIAL_FILTERS,
  PAGE_SIZE,
  SORT_OPTIONS,
} from "@/lib/store/catalog";

const toolbarButtonClassName =
  "h-9 rounded-lg bg-brand-linen border-brand-ochre border-[.1px] text-sm font-medium shadow-[0_0_6px_rgb(167_131_91/0.7)] outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function CatalogView({
  products,
  categories = CATEGORIES,
  initialFilters = INITIAL_FILTERS,
  whatsappNumber,
}) {
  const [filters, setFilters] = useState(
    initialFilters
  );
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] =
    useState(false);
  const resultsRef = useRef(null);

  const bounds = getPriceBounds(products);
  const results = filterProducts(
    products,
    filters
  );
  const pageCount = Math.ceil(
    results.length / PAGE_SIZE
  );
  const visible = results.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function updateFilters(changes) {
    setFilters((current) => ({
      ...current,
      ...changes,
    }));
    setPage(1);
  }

  function changePage(nextPage) {
    setPage(nextPage);
    resultsRef.current?.scrollIntoView({
      block: "start",
    });
  }

  return (
    <div className='flex flex-1 flex-col bg-brand-linen'>
      <div className='px-4 pt-3 lg:px-8 lg:pt-4'>
        <div className='relative'>
          <Search
            className='pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-charcoal-mid'
            aria-hidden='true'
          />
          <input
            type='search'
            aria-label='Buscar por nome ou código da peça'
            placeholder='Buscar por nome ou código da peça'
            value={filters.search}
            onChange={(event) =>
              updateFilters({
                search: event.target.value,
              })
            }
            className='h-11 w-full rounded-xl border border-brand-ochre bg-brand-sand pr-4 pl-11 font-outfit text-base shadow-[0_0_6px_rgb(167_131_91/0.5)] outline-none placeholder:text-charcoal-mid focus-visible:ring-2 focus-visible:ring-ring lg:font-sans lg:text-sm'
          />
        </div>
      </div>

      <CategoryChips
        categories={categories}
        value={filters.category}
        onChange={(category) =>
          updateFilters({ category })
        }
      />

      <div
        ref={resultsRef}
        className='flex-1 bg-brand-sand px-4 pt-3 pb-8 lg:grid lg:grid-cols-[231px_1fr] lg:gap-6 lg:bg-transparent lg:px-8 lg:pt-12'>
        <div className='mb-4 flex items-center justify-between gap-2 lg:sr-only'>
          <p
            role='status'
            className='text-sm text-charcoal-mid'>
            {results.length}{" "}
            {results.length === 1
              ? "peça"
              : "peças"}
          </p>
          <div className='flex gap-2 lg:hidden'>
            <button
              type='button'
              aria-expanded={filtersOpen}
              aria-controls='filtros-catalogo'
              onClick={() =>
                setFiltersOpen(
                  (open) => !open
                )
              }
              className={`${toolbarButtonClassName} inline-flex items-center gap-2 px-3.5`}>
              <ListFilter
                className='size-4 text-brand-charcoal'
                aria-hidden='true'
              />
              Filtrar
            </button>
            <div className='relative'>
              <select
                aria-label='Ordenar por'
                value={filters.sort}
                onChange={(event) =>
                  updateFilters({
                    sort: event.target.value,
                  })
                }
                className={`${toolbarButtonClassName} appearance-none pr-9 pl-3.5`}>
                {SORT_OPTIONS.map(
                  (option) => (
                    <option
                      key={option.value}
                      value={option.value}>
                      {option.label}
                    </option>
                  )
                )}
              </select>
              <ChevronDown
                className='pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-brand-charcoal'
                aria-hidden='true'
              />
            </div>
          </div>
        </div>

        <CatalogFilters
          id='filtros-catalogo'
          open={filtersOpen}
          filters={filters}
          categories={categories}
          bounds={bounds}
          onChange={updateFilters}
        />

        <div className='mt-5 lg:mt-0'>
          {visible.length > 0 ? (
            <ul className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6 xl:grid-cols-4'>
              {visible.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    whatsappNumber={
                      whatsappNumber
                    }
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className='flex flex-col items-center gap-4 py-16 text-center'>
              <p>
                Nenhuma peça encontrada com
                esses filtros.
              </p>
              <button
                type='button'
                onClick={() =>
                  updateFilters({
                    ...INITIAL_FILTERS,
                    sort: filters.sort,
                  })
                }
                className='h-11 rounded-lg bg-brand-yellow px-5 text-sm font-semibold outline-none hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring'>
                Limpar filtros
              </button>
            </div>
          )}
          <CatalogPagination
            page={page}
            pageCount={pageCount}
            onChange={changePage}
          />
        </div>
      </div>
    </div>
  );
}
