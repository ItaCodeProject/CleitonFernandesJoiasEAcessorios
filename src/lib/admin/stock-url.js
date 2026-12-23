/**
 * Filtros do estoque ficam na URL: /admin/stock?q=&filter=&page=
 *  - q: busca por nome ou código
 *  - filter: "low" | "out" | "cat:<categoria>" (mesmos valores dos chips)
 *  - page: página (começa em 1)
 */
export function buildStockSearch(current, updates = {}) {
  const next = { q: "", filter: "", page: 1, ...current, ...updates };
  // Mudou busca ou filtro: volta para a primeira página.
  if (!("page" in updates)) next.page = 1;

  const params = new URLSearchParams();
  if (next.q) params.set("q", next.q);
  if (next.filter && next.filter !== "all") params.set("filter", next.filter);
  if (Number(next.page) > 1) params.set("page", String(next.page));

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function buildStockHref(current, updates) {
  return `/admin/stock${buildStockSearch(current, updates)}`;
}
