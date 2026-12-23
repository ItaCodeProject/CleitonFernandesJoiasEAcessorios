import { SALE_STATUS } from "@/lib/admin/sales-constants";
import { cn } from "@/lib/utils";

/** Etiqueta da situação da venda. */
export function SaleStatusBadge({ status, className }) {
  const { label, className: color } = SALE_STATUS[status];
  return (
    <span
      className={cn("inline-block shrink-0 rounded-lg px-2.5 py-[5px] text-xs font-semibold whitespace-nowrap", color, className)}
    >
      {label}
    </span>
  );
}
