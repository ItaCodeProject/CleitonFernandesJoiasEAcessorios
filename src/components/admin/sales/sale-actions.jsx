import { Eye, Pencil } from "lucide-react";

import { iconButton } from "@/components/admin/products/button-styles";
import { orderCode } from "@/lib/store/whatsapp";

/** Botões de ver detalhes e editar a venda. */
export function SaleActions({ sale, onOpen }) {
  const name = `pedido ${orderCode(sale.id)} de ${sale.customerName}`;
  return (
    <div className="flex shrink-0 gap-1">
      <button type="button" aria-label={`Ver detalhes do ${name}`} onClick={() => onOpen("details", sale.id)} className={iconButton}>
        <Eye className="size-5" aria-hidden="true" />
      </button>
      <button type="button" aria-label={`Editar ${name}`} onClick={() => onOpen("edit", sale.id)} className={iconButton}>
        <Pencil className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}
