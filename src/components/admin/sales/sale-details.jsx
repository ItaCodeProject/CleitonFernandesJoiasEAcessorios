import { Pencil } from "lucide-react";

import { buttonBase } from "@/components/admin/products/button-styles";
import { DialogBody, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatCents, formatDateTime, formatPhone } from "@/lib/admin/format";
import { orderCode } from "@/lib/store/whatsapp";
import { cn } from "@/lib/utils";
import { SaleStatusBadge } from "./sale-status-badge";

function Info({ label, children, className }) {
  return (
    <div className={className}>
      <dt className="text-xs font-medium text-charcoal-mid">{label}</dt>
      <dd className="mt-0.5 text-sm wrap-anywhere whitespace-pre-line">{children || "Não informado"}</dd>
    </div>
  );
}

/** Conteúdo do modal de detalhes da venda. */
export function SaleDetails({ sale, onEdit }) {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="lining-nums">Pedido #{orderCode(sale.id)}</DialogTitle>
        <DialogDescription>Feito em {formatDateTime(sale.createdAt)}</DialogDescription>
      </DialogHeader>

      <DialogBody className="flex flex-col gap-5">
        <dl className="grid gap-4 sm:grid-cols-2">
          <Info label="Situação">
            <SaleStatusBadge status={sale.status} />
          </Info>
          <Info label="Última atualização">{formatDateTime(sale.updatedAt)}</Info>
          <Info label="Cliente">{sale.customerName}</Info>
          <Info label="Telefone">{formatPhone(sale.customerPhone)}</Info>
          <Info label="Endereço de entrega" className="sm:col-span-2">{sale.shippingAddress}</Info>
          <Info label="Observações" className="sm:col-span-2">{sale.notes}</Info>
        </dl>

        <section aria-labelledby="sale-items">
          <h3 id="sale-items" className="text-sm font-semibold">Peças do pedido</h3>
          <ul className="mt-2 divide-y divide-brand-ochre/40 rounded-lg border border-brand-ochre/40 bg-background">
            {sale.items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm">
                <div className="min-w-0">
                  <p className="font-medium wrap-anywhere">{item.productName}</p>
                  <p className="text-xs text-charcoal-mid tabular-nums">
                    {item.quantity} × {formatCents(item.unitPrice)}
                  </p>
                </div>
                <p className="whitespace-nowrap tabular-nums">{formatCents(item.quantity * item.unitPrice)}</p>
              </li>
            ))}
            <li className="flex justify-between gap-4 px-3.5 py-3 font-semibold">
              <span>Total</span>
              <span className="tabular-nums">{formatCents(sale.total)}</span>
            </li>
          </ul>
        </section>
      </DialogBody>

      <DialogFooter>
        <button
          type="button"
          onClick={onEdit}
          className={cn(buttonBase, "h-12 bg-brand-charcoal text-brand-linen hover:bg-black")}
        >
          <Pencil className="size-[18px]" aria-hidden="true" />
          Editar venda
        </button>
        <DialogClose className={cn(buttonBase, "h-12 border border-brand-charcoal text-brand-charcoal hover:bg-black/5")}>
          Fechar
        </DialogClose>
      </DialogFooter>
    </>
  );
}
