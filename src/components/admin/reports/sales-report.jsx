import { SaleStatusBadge } from "@/components/admin/sales/sale-status-badge";
import { SummaryCards } from "@/components/admin/summary-cards";
import { formatCents, formatNumber } from "@/lib/admin/format";
import { revenueOverTime, summarizeSales, topProducts } from "@/lib/admin/report-query";
import { SALE_STATUS_LIST } from "@/lib/admin/sales-constants";
import { BarList, ColumnChart, EmptyNote, ReportCard } from "./charts";

const monthLabel = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" });
const monthTitle = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });

/** Formata o mês ou o dia para o gráfico: versão curta e completa. */
function describeDate(key) {
  if (key.length === 7) {
    const date = new Date(`${key}-01T00:00:00Z`);
    return { label: monthLabel.format(date).replace(".", ""), title: monthTitle.format(date) };
  }
  const [year, month, day] = key.split("-");
  return { label: `${day}/${month}`, title: `${day}/${month}/${year}` };
}

/** Relatório de vendas do período. */
export function SalesReport({ sales, period, now }) {
  const summary = summarizeSales(sales);
  const points = revenueOverTime(sales, period, now).map((point) => ({
    ...point,
    ...describeDate(point.key),
    text: `${formatCents(point.value)} · ${point.count === 1 ? "1 venda" : `${point.count} vendas`}`,
  }));
  const top = topProducts(sales).map((row) => ({ ...row, detail: formatCents(row.revenue) }));

  return (
    <>
      <SummaryCards
        cards={[
          { label: "Faturamento", value: formatCents(summary.revenue), tone: "dark" },
          { label: "Vendas concluídas", value: formatNumber(summary.paidCount) },
          { label: "Valor médio por venda", value: formatCents(summary.average) },
          { label: "A receber (pendentes)", value: formatCents(summary.pendingTotal), tone: "warn" },
        ]}
      />

      <div className="flex flex-col gap-4 bg-card p-4 lg:gap-6 lg:bg-transparent lg:p-0">
        <p className="text-[13px] text-muted-foreground">
          Faturamento, vendas concluídas e peças mais vendidas contam só vendas pagas ou entregues.
        </p>

        <ReportCard title="Faturamento" description={period === "all" ? "Por mês, até os últimos 12 meses" : "Por dia"}>
          {summary.revenue > 0 ? (
            <ColumnChart points={points} formatTick={(cents) => `R$ ${formatNumber(cents / 100)}`} />
          ) : (
            <EmptyNote>Nenhuma venda concluída neste período.</EmptyNote>
          )}
        </ReportCard>

        <div className="grid items-start gap-4 lg:gap-6 xl:grid-cols-2">
          <ReportCard title="Peças mais vendidas" description="As 5 primeiras, por unidades">
            {top.length ? <BarList rows={top} unit="un." /> : <EmptyNote>Nenhuma peça vendida neste período.</EmptyNote>}
          </ReportCard>

          <ReportCard title="Vendas por situação" description="Quantidade e valor em cada situação">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-charcoal-mid">
                <tr>
                  <th scope="col" className="pb-1 font-medium">Situação</th>
                  <th scope="col" className="pb-1 text-right font-medium">Vendas</th>
                  <th scope="col" className="pb-1 text-right font-medium">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-ochre/40">
                {SALE_STATUS_LIST.map(({ key }) => {
                  const list = sales.filter((sale) => sale.status === key);
                  return (
                    <tr key={key}>
                      <td className="py-2.5"><SaleStatusBadge status={key} /></td>
                      <td className="py-2.5 text-right tabular-nums">{list.length}</td>
                      <td className="py-2.5 text-right whitespace-nowrap tabular-nums">
                        {formatCents(list.reduce((sum, sale) => sum + sale.total, 0))}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </ReportCard>
        </div>
      </div>
    </>
  );
}
