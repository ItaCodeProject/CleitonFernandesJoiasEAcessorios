// Regras do estoque.

/** Quantidade máxima considerada "estoque baixo" (0 = esgotada). */
export const LOW_STOCK_THRESHOLD = 2;

/** Peças por página na tela de estoque. */
export const PAGE_SIZE = 20;

/** Categorias dos filtros e do formulário de peça, em ordem alfabética. */
export const PRODUCT_CATEGORIES = ["Anéis", "Brincos", "Brincos infantis", "Colares", "Pingentes", "Pulseiras", "Relógios", "Tornozeleiras"];

const STATUS = {
  inStock: { key: "inStock", label: "Em estoque", className: "bg-ok-soft text-ok-strong" },
  low: { key: "low", label: "Estoque baixo", className: "bg-warn-soft text-warn-strong" },
  out: { key: "out", label: "Esgotada", className: "bg-brand-charcoal text-brand-yellow" },
};

export function getStockStatus(quantity) {
  if (quantity <= 0) return STATUS.out;
  if (quantity <= LOW_STOCK_THRESHOLD) return STATUS.low;
  return STATUS.inStock;
}
