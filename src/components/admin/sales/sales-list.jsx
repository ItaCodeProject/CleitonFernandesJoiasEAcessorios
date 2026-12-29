import { formatCents, formatDate } from "@/lib/admin/format";
import { orderCode } from "@/lib/store/whatsapp";
import { SaleActions } from "./sale-actions";
import { SaleStatusBadge } from "./sale-status-badge";

/** Lista de vendas em cartões (mobile). */
export function SalesList({ sales, onOpen }) {
  return (
    <ul className="flex flex-col gap-4 bg-card p-4 lg:hidden">
      {sales.map((sale) => (
        <li
          key={sale.id}
          className="flex flex-col gap-2 rounded-xl border-[0.1px] border-brand-ochre bg-background p-3 shadow-[0_1px_5px_0_var(--color-brand-ochre)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-baskerville text-sm leading-[18px] font-semibold wrap-anywhere">{sale.customerName}</p>
              <p className="mt-0.5 text-[11px] text-charcoal-mid">
                #{orderCode(sale.id)} · {formatDate(sale.createdAt)}
              </p>
            </div>
            <SaleStatusBadge status={sale.status} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-base font-semibold tabular-nums">{formatCents(sale.total)}</p>
            <SaleActions sale={sale} onOpen={onOpen} />
          </div>
        </li>
      ))}
    </ul>
  );
}
