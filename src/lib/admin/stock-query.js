// Filtro, paginação, totais e CSV do estoque.

import { normalizeText } from "./format";
import { PAGE_SIZE, getStockStatus } from "./stock-constants";

/** Lê e valida os filtros da URL: ?q=&filter=&page= */
export function parseStockQuery(searchParams) {
  const filter = searchParams.get("filter") ?? "";
  const validFilter =
    filter === "low" || filter === "out" || (filter.startsWith("cat:") && filter.length > 4);
  const page = Number.parseInt(searchParams.get("page"), 10);

  return {
    q: (searchParams.get("q") ?? "").slice(0, 100),
    filter: validFilter ? filter : "",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Peças que combinam com a busca e o filtro. */
export function filterProducts(items, { q, filter }) {
  const term = normalizeText(q);
  return items.filter((item) => {
    const status = getStockStatus(item.stock).key;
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
  return { items: filtered.slice(start, start + PAGE_SIZE), total, page, totalPages };
}

/** Totais dos cartões do topo. */
export function summarizeProducts(items) {
  const summary = { total: items.length, inStock: 0, low: 0, out: 0 };
  for (const item of items) {
    const status = getStockStatus(item.stock).key;
    if (status === "out") summary.out += 1;
    else {
      summary.inStock += 1;
      if (status === "low") summary.low += 1;
    }
  }
  return summary;
}

function csvField(value) {
  let text = String(value ?? "");
  // Evita que o texto seja executado como fórmula no Excel.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[;"\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Linhas -> CSV separado por ";", com BOM para o Excel ler os acentos. */
export function buildCsv(rows) {
  return "\uFEFF" + rows.map((row) => row.map(csvField).join(";")).join("\r\n");
}

/** 18990 -> "189,90" */
export function centsToCsv(cents) {
  return (cents / 100).toFixed(2).replace(".", ",");
}

/** Relatório CSV do estoque. */
export function buildStockCsv(items) {
  const header = ["Código", "Peça", "Categoria", "Preço (R$)", "Quantidade", "Situação"];
  const rows = items.map((item) => [
    item.code,
    item.name,
    item.category,
    centsToCsv(item.price),
    item.stock,
    getStockStatus(item.stock).label,
  ]);
  return buildCsv([header, ...rows]);
}

/** Nome do arquivo do relatório: relatorio-<nome>-AAAA-MM-DD.csv */
export function csvFilename(name) {
  const date = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  return `relatorio-${name}-${date}.csv`;
}
