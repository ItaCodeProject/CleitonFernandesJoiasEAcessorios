// Filtro, totais e CSV das vendas.

import { orderCode } from "@/lib/store/whatsapp";
import { formatDateTime, formatPhone, normalizeText } from "./format";
import { SALE_STATUS } from "./sales-constants";
import { buildCsv, centsToCsv } from "./stock-query";

/** Lê e valida os filtros da URL: ?q=&filter=<situação>&page= */
export function parseSalesQuery(searchParams) {
  const filter = searchParams.get("filter") ?? "";
  const page = Number.parseInt(searchParams.get("page"), 10);
  return {
    q: (searchParams.get("q") ?? "").slice(0, 100),
    filter: Object.hasOwn(SALE_STATUS, filter) ? filter : "",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Filtra as vendas pela busca e pela situação, da mais nova para a mais antiga. */
export function filterSales(sales, { q, filter }) {
  const term = normalizeText(q).replace(/^#/, "");
  return sales
    .filter((sale) => {
      if (filter && sale.status !== filter) return false;
      if (!term) return true;
      const text = [
        orderCode(sale.id),
        sale.customerName,
        sale.customerPhone,
        formatPhone(sale.customerPhone),
        ...sale.items.map((item) => item.productName),
      ].join(" ");
      return normalizeText(text).includes(term);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/** Quantidade de vendas em cada situação: { pendente: 2, pago: 2, ... } */
export function countByStatus(sales) {
  const counts = Object.fromEntries(Object.keys(SALE_STATUS).map((key) => [key, 0]));
  for (const sale of sales) counts[sale.status] += 1;
  return counts;
}

/** Total de unidades de uma venda. */
export function countUnits(sale) {
  return sale.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function buildSalesCsv(sales) {
  const header = ["Pedido", "Data", "Cliente", "Telefone", "Itens", "Total (R$)", "Situação"];
  const rows = sales.map((sale) => [
    orderCode(sale.id),
    formatDateTime(sale.createdAt),
    sale.customerName,
    formatPhone(sale.customerPhone),
    sale.items.map((item) => `${item.quantity}x ${item.productName}`).join(", "),
    centsToCsv(sale.total),
    SALE_STATUS[sale.status].label,
  ]);
  return buildCsv([header, ...rows]);
}
