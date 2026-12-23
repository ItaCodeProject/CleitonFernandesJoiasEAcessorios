// Filtro, paginação, totais e CSV do estoque.
// Funções puras, usadas no servidor (stock-service.js) e no navegador.

import { normalizeText } from "./format";
import { PAGE_SIZE, getStockStatus } from "./stock-constants";

/** Lê e valida os filtros vindos da URL (objeto ou URLSearchParams). */
export function parseStockQuery(searchParams = {}) {
  const get =
    typeof searchParams.get === "function"
      ? (key) => searchParams.get(key) ?? undefined
      : (key) => {
          const value = searchParams[key];
          return Array.isArray(value) ? value[0] : value;
        };

  const filter = get("filter") ?? "";
  const validFilter =
    filter === "low" || filter === "out" || (filter.startsWith("cat:") && filter.length > 4);
  const page = Number.parseInt(get("page"), 10);

  return {
    q: String(get("q") ?? "").slice(0, 100),
    filter: validFilter ? filter : "",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Peças que combinam com a busca e o filtro. */
export function filterProducts(items, { q, filter }) {
  const term = normalizeText(q);
  return items.filter((item) => {
    const status = getStockStatus(item.quantity).key;
    if (filter === "low" && status !== "low") return false;
    if (filter === "out" && status !== "out") return false;
    if (filter.startsWith("cat:") && item.category !== filter.slice(4)) return false;
    if (term && !normalizeText(`${item.name} ${item.code}`).includes(term)) return false;
    return true;
  });
}

/** Uma página das peças filtradas. */
export function paginateProducts(filtered, requestedPage) {
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * PAGE_SIZE;
  return { items: filtered.slice(start, start + PAGE_SIZE), total, page, totalPages, pageSize: PAGE_SIZE };
}

/** Totais dos cartões do topo. */
export function summarizeProducts(items) {
  const summary = { total: items.length, inStock: 0, low: 0, out: 0 };
  for (const item of items) {
    const status = getStockStatus(item.quantity).key;
    if (status === "out") summary.out += 1;
    else {
      summary.inStock += 1;
      if (status === "low") summary.low += 1;
    }
  }
  return summary;
}

function csvField(value) {
  const text = String(value);
  return /[;"\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Relatório CSV separado por ";". */
export function buildStockCsv(items) {
  const header = ["Código", "Peça", "Categoria", "Preço (R$)", "Quantidade", "Situação"];
  const rows = items.map((item) => [
    item.code,
    item.name,
    item.category,
    Number(item.price).toFixed(2).replace(".", ","),
    item.quantity,
    getStockStatus(item.quantity).label,
  ]);
  return "\uFEFF" + [header, ...rows].map((r) => r.map(csvField).join(";")).join("\r\n");
}

/** Nome do arquivo do relatório: relatorio-estoque-AAAA-MM-DD.csv */
export function stockCsvFilename() {
  const date = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  return `relatorio-estoque-${date}.csv`;
}
