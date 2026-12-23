import { formatCents, formatDate, formatPhone } from "@/lib/admin/format";
import { countUnits } from "@/lib/admin/sales-query";
import { orderCode } from "@/lib/store/whatsapp";
import { SaleActions } from "./sale-actions";
import { SaleStatusBadge } from "./sale-status-badge";

const th = "px-3 py-3 text-left text-sm font-bold text-light-gray";

/** Tabela de vendas (desktop). */
export function SalesTable({ sales, onOpen }) {
  return (
    <div className="hidden overflow-x-auto rounded-[14px] border border-brand-ochre bg-card shadow-[2px_2px_5px_0.6px_var(--color-brand-ochre)] lg:block">
      <table className="w-full min-w-[42rem] border-collapse">
        <caption className="sr-only">Vendas, da mais recente para a mais antiga</caption>
        <thead className="bg-brand-ochre">
          <tr>
            <th scope="col" className={`${th} pl-5`}>Pedido</th>
            <th scope="col" className={th}>Cliente</th>
            <th scope="col" className={th}>Data</th>
            <th scope="col" className={`${th} hidden xl:table-cell`}>Peças</th>
            <th scope="col" className={th}>Total</th>
            <th scope="col" className={th}>Situação</th>
            <th scope="col" className="w-24 py-3 pr-5 pl-3">
              <span className="sr-only">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y-[1.5px] divide-brand-ochre text-sm">
          {sales.map((sale) => (
            <tr key={sale.id}>
              <td className="py-2.5 pr-3 pl-5 whitespace-nowrap tabular-nums">#{orderCode(sale.id)}</td>
              <td className="px-3 py-2.5">
                <p className="font-medium wrap-anywhere">{sale.customerName}</p>
                <p className="text-xs whitespace-nowrap text-charcoal-mid">{formatPhone(sale.customerPhone) || "Sem telefone"}</p>
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap tabular-nums">{formatDate(sale.createdAt)}</td>
              <td className="hidden px-3 py-2.5 whitespace-nowrap tabular-nums xl:table-cell">{countUnits(sale)} un.</td>
              <td className="px-3 py-2.5 whitespace-nowrap tabular-nums">{formatCents(sale.total)}</td>
              <td className="px-3 py-2.5">
                <SaleStatusBadge status={sale.status} />
              </td>
              <td className="py-2.5 pr-4 pl-3">
                <SaleActions sale={sale} onOpen={onOpen} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
