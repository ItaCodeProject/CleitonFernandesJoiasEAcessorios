import { getStockStatus } from "@/lib/admin/stock-constants";
import { EditLink } from "./edit-link";
import { PartThumb } from "./part-thumb";

/** Lista de peças em cartões (mobile). */
export function StockList({ items }) {
  return (
    <ul className="flex flex-col gap-4 bg-card p-4 lg:hidden">
      {items.map((item) => {
        const status = getStockStatus(item.stock);
        const badge = status.key === "out" ? status.label : `${item.stock} un.`;
        return (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-xl border-[0.1px] border-brand-ochre bg-background p-2.5 shadow-[0_1px_5px_0_var(--color-brand-ochre)]"
          >
            <PartThumb photo={item.images?.[0]} className="size-14 rounded-lg" iconClassName="size-6" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p className="font-baskerville text-sm leading-[18px] font-semibold wrap-anywhere">{item.name}</p>
              <p className="text-[11px] text-charcoal-mid">Cód. {item.code}</p>
            </div>
            <span
              className={`shrink-0 rounded-lg px-2.5 py-[5px] text-xs font-semibold whitespace-nowrap ${status.className}`}
            >
              <span className="sr-only">{status.label}: </span>
              {badge}
            </span>
            <EditLink item={item} className="-mr-1" />
          </li>
        );
      })}
    </ul>
  );
}
