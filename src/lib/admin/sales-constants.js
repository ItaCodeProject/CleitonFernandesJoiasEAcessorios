// Situações da venda.

export const SALE_STATUS = {
  pendente: { key: "pendente", label: "Pendente", plural: "Pendentes", className: "bg-warn-soft text-warn-strong" },
  pago: { key: "pago", label: "Pago", plural: "Pagas", className: "bg-ok-soft text-ok-strong" },
  entregue: { key: "entregue", label: "Entregue", plural: "Entregues", className: "bg-brand-charcoal text-brand-yellow" },
  cancelado: { key: "cancelado", label: "Cancelado", plural: "Canceladas", className: "bg-white text-destructive" },
};

export const SALE_STATUS_LIST = Object.values(SALE_STATUS);

/** Verifica se a venda conta como faturamento (paga ou entregue). */
export function isPaidSale(sale) {
  return sale.status === "pago" || sale.status === "entregue";
}
