"use client";

import { useProductsStore } from "@/components/admin/products-store";
import { formatNumber } from "@/lib/admin/format";
import { summarizeProducts } from "@/lib/admin/stock-query";

/** Indicadores do topo do estoque. */
export function StockSummary() {
  const { items } = useProductsStore();
  const summary = summarizeProducts(items);

  return (
    <>
      {/* Desktop */}
      <dl className='hidden gap-4 lg:grid lg:grid-cols-2 xl:grid-cols-4'>
        <div className='flex flex-col gap-1.5 rounded-[14px] border-[0.2px] border-brand-ochre bg-card p-[18px] shadow-[0_0_4px_0.2px_var(--color-brand-ochre)]'>
          <dt className='text-[13px] font-medium text-charcoal-mid'>
            Peças cadastradas
          </dt>
          <dd className='font-sans text-[34px] leading-tight font-bold'>
            {formatNumber(summary.total)}
          </dd>
        </div>
        <div className='flex flex-col gap-1.5 rounded-[14px] border-[0.2px] border-brand-ochre bg-card p-[18px] shadow-[0_0_4px_0.2px_var(--color-brand-ochre)]'>
          <dt className='text-[13px] font-medium text-charcoal-mid'>
            Em estoque
          </dt>
          <dd className='font-sans text-[34px] leading-tight font-bold'>
            {formatNumber(summary.inStock)}
          </dd>
        </div>
        <div className='flex flex-col gap-1.5 rounded-[14px] bg-brand-ochre p-[18px]'>
          <dt className='text-[13px] font-medium text-charcoal-mid'>
            Estoque baixo
          </dt>
          <dd className='font-sans text-[34px] leading-tight font-bold text-off-white'>
            {formatNumber(summary.low)}
          </dd>
        </div>
        <div className='flex flex-col gap-1.5 rounded-[14px] bg-brand-charcoal p-[18px]'>
          <dt className='text-[13px] font-medium text-silver'>
            Esgotadas
          </dt>
          <dd className='font-sans text-[34px] leading-tight font-bold text-brand-yellow'>
            {formatNumber(summary.out)}
          </dd>
        </div>
      </dl>

      {/* Mobile */}
      <dl className='grid grid-cols-3 gap-2 bg-background p-4 lg:hidden'>
        <div className='flex min-h-22 flex-col items-center justify-between rounded-xl border border-brand-sand bg-card p-3 text-center'>
          <dt className='text-[11.5px] leading-[14px] text-charcoal-mid'>
            Peças cadastradas
          </dt>
          <dd className='font-outfit text-2xl font-bold'>
            {formatNumber(summary.total)}
          </dd>
        </div>
        <div className='flex min-h-22 flex-col items-center justify-between rounded-xl bg-warn-soft p-3 text-center'>
          <dt className='text-[11.5px] leading-[14px] text-charcoal-mid'>
            Estoque baixo
          </dt>
          <dd className='font-outfit text-2xl font-bold text-warn-strong'>
            {formatNumber(summary.low)}
          </dd>
        </div>
        <div className='flex min-h-22 flex-col items-center justify-between rounded-xl bg-brand-charcoal p-3 text-center'>
          <dt className='text-[11.5px] leading-[14px] text-silver'>
            Esgotadas
          </dt>
          <dd className='font-outfit text-2xl font-bold text-brand-yellow'>
            {formatNumber(summary.out)}
          </dd>
        </div>
      </dl>
    </>
  );
}
