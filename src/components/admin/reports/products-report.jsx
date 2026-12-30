import Link from "next/link";

import { EditLink } from "@/components/admin/stock/edit-link";
import { SummaryCards } from "@/components/admin/summary-cards";
import { formatCents, formatNumber } from "@/lib/admin/format";
import { productsToRestock, stockByCategory, summarizeStock } from "@/lib/admin/report-query";
import { LOW_STOCK_THRESHOLD, getStockStatus } from "@/lib/admin/stock-constants";
import { BarList, EmptyNote, ReportCard } from "./charts";

const th = "px-3 py-3 text-left text-sm font-bold text-light-gray first:pl-4 last:pr-4 lg:first:pl-5 lg:last:pr-5";
const td = "px-3 py-2.5 first:pl-4 last:pr-4 lg:first:pl-5 lg:last:pr-5";

function Availability({ product }) {
  const status = getStockStatus(product.stock);
  return (
    <>
      <span className={`inline-block rounded-lg px-2.5 py-[5px] text-xs font-semibold whitespace-nowrap ${status.className}`}>
        {status.label}
      </span>
      {product.status ? null : <span className="mt-1 block text-xs text-charcoal-mid">Fora da loja</span>}
    </>
  );
}

/** Relatório de produtos: peças cadastradas, quantidades e disponibilidade. */
export function ProductsReport({ products }) {
  const summary = summarizeStock(products);
  const restock = productsToRestock(products);
  const categories = stockByCategory(products).map((row) => ({
    ...row,
    detail: row.count === 1 ? "1 peça" : `${row.count} peças`,
  }));
  const sorted = products.toSorted((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  return (
    <>
      <SummaryCards
        cards={[
          { label: "Peças cadastradas", value: formatNumber(summary.products) },
          { label: "Unidades em estoque", value: formatNumber(summary.units) },
          { label: "Valor em estoque", value: formatCents(summary.value) },
          { label: "Peças para repor", value: formatNumber(summary.toRestock), tone: "dark" },
        ]}
      />

      <div className="flex flex-col gap-4 bg-card p-4 lg:gap-6 lg:bg-transparent lg:p-0">
        <div className="grid items-start gap-4 lg:gap-6 xl:grid-cols-2">
          <ReportCard title="Estoque por categoria" description="Unidades disponíveis em cada categoria">
            {categories.length ? <BarList rows={categories} unit="un." /> : <EmptyNote>Nenhuma peça cadastrada.</EmptyNote>}
          </ReportCard>

          <ReportCard title="Peças para repor" description={`Esgotadas ou com até ${LOW_STOCK_THRESHOLD} unidades`}>
            {restock.length ? (
              <ul className="divide-y divide-brand-ochre/40">
                {restock.map((product) => (
                  <li key={product.id} className="flex items-center gap-3 py-2 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium wrap-anywhere">{product.name}</p>
                      <p className="text-xs text-charcoal-mid">Cód. {product.code}</p>
                    </div>
                    <span className="font-semibold whitespace-nowrap tabular-nums">{product.stock} un.</span>
                    <EditLink item={product} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyNote>Nenhuma peça precisa de reposição.</EmptyNote>
            )}
          </ReportCard>
        </div>

        <section aria-labelledby="products-table" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="products-table" className="font-heading text-lg font-semibold">Todas as peças</h2>
            <Link
              href="/admin/stock"
              className="rounded text-sm font-semibold underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Ver estoque
            </Link>
          </div>
          <div className="overflow-hidden rounded-[14px] border border-brand-ochre bg-background lg:bg-card">
            <table className="w-full border-collapse">
              <thead className="bg-brand-ochre">
                <tr>
                  <th scope="col" className={th}>Peça</th>
                  <th scope="col" className={`${th} hidden sm:table-cell`}>Categoria</th>
                  <th scope="col" className={`${th} text-right`}>
                    <span className="sm:hidden">Qtd.</span>
                    <span className="hidden sm:inline">Quantidade</span>
                  </th>
                  <th scope="col" className={`${th} hidden text-right md:table-cell`}>Valor em estoque</th>
                  <th scope="col" className={th}>Disponibilidade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-ochre/60 text-sm">
                {sorted.map((product) => (
                  <tr key={product.id}>
                    <td className={td}>
                      <p className="font-medium wrap-anywhere">{product.name}</p>
                      <p className="text-xs text-charcoal-mid">Cód. {product.code}</p>
                    </td>
                    <td className={`${td} hidden sm:table-cell`}>{product.category}</td>
                    <td className={`${td} text-right tabular-nums`}>{formatNumber(product.stock)}</td>
                    <td className={`${td} hidden text-right whitespace-nowrap tabular-nums md:table-cell`}>
                      {formatCents(product.stock * product.price)}
                    </td>
                    <td className={td}>
                      <Availability product={product} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
