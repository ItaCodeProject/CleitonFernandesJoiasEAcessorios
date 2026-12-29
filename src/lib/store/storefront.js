import "server-only";

import { cache } from "react";

import { mockProducts } from "./mock-products";
import { isProductId } from "./product-id";
import { getProductById, listProducts } from "./product-service";
import { getStoreWhatsappNumber } from "./whatsapp";

// Sem banco configurado, o desenvolvimento usa os dados de exemplo.
// Em produção o banco é obrigatório: um erro aqui aparece em vez de peças falsas.
const useMockData = !process.env.DATABASE_URL && process.env.NODE_ENV !== "production";

// A API limita cada página a 48 peças. TODO: paginar no servidor quando o catálogo crescer.
const CATALOG_LIMIT = 48;

function available(product) {
  return { ...product, available: product.stock > 0 };
}

/** Peças mais recentes, para a seção "Destaques" da página inicial. */
export async function getFeaturedProducts(limit = 8) {
  if (useMockData) return mockProducts.slice(0, limit).map(available);
  const { items } = await listProducts({ q: "", category: "", sort: "recent", page: 1, pageSize: limit });
  return items;
}

/** Todas as peças publicadas, filtradas no navegador pelo catálogo. */
export async function getCatalogProducts() {
  if (useMockData) return mockProducts.map(available);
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
export const getStoreProduct = cache(async (id) => {
  if (useMockData) {
    if (!isProductId(id)) return null;
    const product = mockProducts.find((item) => item.id === id);
    return product ? available(product) : null;
  }
  return getProductById(id);
});

/** Número do WhatsApp da loja (variável WHATSAPP_NUMBER), ou null. */
export function getWhatsappNumber() {
  return getStoreWhatsappNumber();
}
