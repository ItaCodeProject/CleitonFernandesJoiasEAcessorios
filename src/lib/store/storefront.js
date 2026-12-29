import "server-only";

import { cache } from "react";

import { getProductById, listCategoryCovers, listProducts } from "./product-service";
import { getStoreWhatsappNumber } from "./whatsapp";

// A API limita cada página a 48 peças. TODO: paginar no servidor quando o catálogo crescer.
const CATALOG_LIMIT = 48;

/** Peças mais recentes, para a seção "Destaques" da página inicial. */
export async function getFeaturedProducts(limit = 8) {
  const { items } = await listProducts({ q: "", category: "", sort: "recent", page: 1, pageSize: limit });
  return items;
}

/** Fotos de capa das peças publicadas para o carrossel da página inicial. */
export async function getHeroSlides(limit = 5) {
  const { items } = await listProducts({
    q: "",
    category: "",
    sort: "recent",
    page: 1,
    pageSize: Math.min(Math.max(limit, 1), 8),
  });

  return items
    .filter((product) => product.images?.[0])
    .slice(0, limit)
    .map((product) => ({
      src: product.images[0],
      alt: `${product.name} (cód. ${product.code})`,
    }));
}

/** Categorias publicadas com a foto da primeira peça de cada uma. */
export async function getCategoryCovers() {
  return listCategoryCovers();
}

/** Todas as peças publicadas, filtradas no navegador pelo catálogo. */
export async function getCatalogProducts() {
  const { items } = await listProducts({
    q: "",
    category: "",
    sort: "recent",
    page: 1,
    pageSize: CATALOG_LIMIT,
  });
  return items;
}

/**
 * Uma peça publicada, ou null quando não existe.
 * cache(): o título da aba e a página usam a mesma consulta na mesma visita.
 */
export const getStoreProduct = cache(async (id) => getProductById(id));

/** Número do WhatsApp da loja (variável WHATSAPP_NUMBER), ou null. */
export function getWhatsappNumber() {
  return getStoreWhatsappNumber();
}
