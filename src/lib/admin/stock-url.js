/** Monta os filtros do estoque na URL: ?q=&filter=&page= */
export function buildStockSearch(current, updates = {}) {
  const next = { q: "", filter: "", page: 1, ...current, ...updates };
  // Volta para a primeira página ao mudar busca ou filtro.
  if (!("page" in updates)) next.page = 1;

  const params = new URLSearchParams();
  if (next.q) params.set("q", next.q);
  if (next.filter && next.filter !== "all") params.set("filter", next.filter);
  if (Number(next.page) > 1) params.set("page", String(next.page));

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}
