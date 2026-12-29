// Cálculos da página de relatórios.

import { dayKey } from "./format";
import { isPaidSale } from "./sales-constants";
import { getStockStatus } from "./stock-constants";

export const REPORT_TABS = [
  { value: "products", label: "Produtos" },
  { value: "sales", label: "Vendas" },
];

export const PERIODS = [
  { value: "all", label: "Todo o período" },
  { value: "30", label: "Últimos 30 dias" },
  { value: "7", label: "Últimos 7 dias" },
];

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_MONTHS = 12;

/** Lê e valida a URL: ?tab=products|sales&period=all|30|7 */
export function parseReportQuery(searchParams) {
  const valid = (options, value) => (options.some((o) => o.value === value) ? value : options[0].value);
  return {
    tab: valid(REPORT_TABS, searchParams.get("tab")),
    period: valid(PERIODS, searchParams.get("period")),
  };
}

export function buildReportHref({ tab, period }) {
  const params = new URLSearchParams();
  if (tab !== REPORT_TABS[0].value) params.set("tab", tab);
  if (period !== PERIODS[0].value) params.set("period", period);
  const qs = params.toString();
  return `/admin/reports${qs ? `?${qs}` : ""}`;
}

/** Dias do período, do mais antigo até hoje: ["2026-12-16", ..., "2026-12-22"] */
function lastDays(count, now) {
  const today = new Date(`${dayKey(now)}T12:00:00Z`).getTime();
  return Array.from({ length: count }, (_, i) =>
    new Date(today - (count - 1 - i) * DAY_MS).toISOString().slice(0, 10)
  );
}

export function filterByPeriod(sales, period, now) {
  if (period === "all") return sales;
  const days = new Set(lastDays(Number(period), now));
  return sales.filter((sale) => days.has(dayKey(sale.createdAt)));
}

/** Faturamento, vendas concluídas, valor médio e pendentes. */
export function summarizeSales(sales) {
  const paid = sales.filter(isPaidSale);
  const pending = sales.filter((sale) => sale.status === "pendente");
  const sum = (list) => list.reduce((total, sale) => total + sale.total, 0);
  const revenue = sum(paid);
  return {
    revenue,
    paidCount: paid.length,
    average: paid.length ? Math.round(revenue / paid.length) : 0,
    pendingTotal: sum(pending),
  };
}

/** Faturamento por dia (7 ou 30 dias) ou por mês (todo o período, até 12 meses). */
export function revenueOverTime(sales, period, now) {
  const paid = sales.filter(isPaidSale);
  const byMonth = period === "all";
  const keyOf = (date) => dayKey(date).slice(0, byMonth ? 7 : 10);

  let keys;
  if (byMonth) {
    const last = keyOf(now);
    const first = paid.map((sale) => keyOf(sale.createdAt)).sort()[0] ?? last;
    keys = [];
    let [year, month] = last.split("-").map(Number);
    while (keys.length < MAX_MONTHS) {
      const key = `${year}-${String(month).padStart(2, "0")}`;
      keys.unshift(key);
      if (key <= first) break;
      month -= 1;
      if (month === 0) [year, month] = [year - 1, 12];
    }
  } else {
    keys = lastDays(Number(period), now);
  }

  const buckets = new Map(keys.map((key) => [key, { key, value: 0, count: 0 }]));
  for (const sale of paid) {
    const bucket = buckets.get(keyOf(sale.createdAt));
    if (!bucket) continue;
    bucket.value += sale.total;
    bucket.count += 1;
  }
  return [...buckets.values()];
}

/** Peças mais vendidas (vendas pagas ou entregues), por unidades. */
export function topProducts(sales, limit = 5) {
  const byProduct = new Map();
  for (const item of sales.filter(isPaidSale).flatMap((sale) => sale.items)) {
    // productId fica nulo no banco quando a peça é excluída.
    const key = item.productId ?? item.productName;
    const row = byProduct.get(key) ?? { key, label: item.productName, value: 0, revenue: 0 };
    row.value += item.quantity;
    row.revenue += item.quantity * item.unitPrice;
    byProduct.set(key, row);
  }
  return [...byProduct.values()].sort((a, b) => b.value - a.value || b.revenue - a.revenue).slice(0, limit);
}

/** Totais do estoque: peças, unidades, valor (preço x quantidade) e peças para repor. */
export function summarizeStock(products) {
  return {
    products: products.length,
    units: products.reduce((sum, item) => sum + item.stock, 0),
    value: products.reduce((sum, item) => sum + item.stock * item.price, 0),
    toRestock: productsToRestock(products).length,
  };
}

/** Unidades em estoque por categoria, da maior para a menor. */
export function stockByCategory(products) {
  const byCategory = new Map();
  for (const item of products) {
    const row = byCategory.get(item.category) ?? { key: item.category, label: item.category, value: 0, count: 0 };
    row.value += item.stock;
    row.count += 1;
    byCategory.set(item.category, row);
  }
  return [...byCategory.values()].sort((a, b) => b.value - a.value);
}

/** Peças esgotadas ou com estoque baixo, da menor quantidade para a maior. */
export function productsToRestock(products) {
  return products.filter((item) => getStockStatus(item.stock).key !== "inStock").sort((a, b) => a.stock - b.stock);
}
