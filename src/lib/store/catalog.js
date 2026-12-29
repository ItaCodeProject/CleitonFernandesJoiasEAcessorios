// Regras do catálogo da loja: categorias, filtros, ordenação e paginação.

export const ALL_CATEGORIES = "Todas";
export const CATEGORIES = [ALL_CATEGORIES, "Anéis", "Colares", "Brincos", "Pulseiras", "Relógios"];
export const MATERIALS = ["Prata", "Ouro"];
export const SORT_OPTIONS = [
  { value: "price-asc", label: "Menor preço" },
  { value: "price-desc", label: "Maior preço" },
];
export const PAGE_SIZE = 8;

export const INITIAL_FILTERS = {
  search: "",
  category: ALL_CATEGORIES,
  materials: [],
  minPrice: "",
  maxPrice: "",
  sort: "price-asc",
};

const priceFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 189.9 -> "R$ 189,90" */
export function formatPrice(value) {
  return priceFormatter.format(value);
}

/** Texto sem acento e em minúsculas, para a busca. */
function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

/** Menor e maior preço da lista, arredondados para reais inteiros. */
export function getPriceBounds(products) {
  if (products.length === 0) return { min: 0, max: 0 };
  const prices = products.map((product) => product.price);
  return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
}

export function filterProducts(products, filters) {
  const search = normalizeText(filters.search);
  const min = filters.minPrice === "" ? -Infinity : Number(filters.minPrice);
  const max = filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);

  return products
    .filter(
      (product) =>
        (filters.category === ALL_CATEGORIES || product.category === filters.category) &&
        (filters.materials.length === 0 || filters.materials.includes(product.material)) &&
        product.price >= min &&
        product.price <= max &&
        (normalizeText(product.name).includes(search) ||
          normalizeText(product.code).includes(search))
    )
    .sort((a, b) => (filters.sort === "price-desc" ? b.price - a.price : a.price - b.price));
}
