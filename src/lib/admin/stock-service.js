import "server-only";

import { mockStockItems, mockStockSummary } from "./mock-stock";
import { filterProducts, paginateProducts } from "./stock-query";

export { parseStockQuery } from "./stock-query";

/**
 * Acesso aos dados do estoque no SERVIDOR.
 *
 * Peça: { id, code, name, category, price (number), quantity (int), description, published }
 */

/**
 * Página de peças com os filtros aplicados.
 * TODO(drizzle): SELECT ... WHERE (filtros) ORDER BY ... LIMIT/OFFSET
 * + COUNT(*) com os mesmos filtros.
 */
export async function getStockPage(query) {
  return paginateProducts(filterProducts(mockStockItems, query), query.page);
}

/** Todas as peças com os filtros (sem paginação), para o relatório CSV. */
export async function getStockForExport(query) {
  return filterProducts(mockStockItems, query);
}

/**
 * Totais dos cartões do topo.
 * TODO(drizzle): COUNT agrupado por situação.
 */
export async function getStockSummary() {
  return mockStockSummary;
}

/**
 * Categorias para os chips de filtro e o formulário de peça.
 * TODO(drizzle): ler da tabela de categorias.
 */
export async function getStockCategories() {
  return [...new Set(mockStockItems.map((item) => item.category))].sort((a, b) =>
    a.localeCompare(b, "pt-BR")
  );
}

/**
 * Uma peça pelo id. Retorna null se não existir.
 * TODO(drizzle): db.select().from(products).where(eq(products.id, id)).limit(1)
 */
export async function getProductById(id) {
  const item = mockStockItems.find((product) => product.id === String(id));
  return item ? { ...item } : null;
}
