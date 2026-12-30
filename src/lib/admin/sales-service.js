import "server-only";

import { io } from "next/cache";

import { createClient } from "@/lib/supabase/server";

// Colunas usadas no painel (nomes da tabela orders/order_items).
const SALE_COLUMNS =
  "id, status, total, customer_name, customer_phone, shipping_address, notes, created_at, updated_at";
const ITEM_COLUMNS = "id, order_id, product_id, product_name, unit_price, quantity";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isSaleId(value) {
  return UUID_REGEX.test(String(value ?? ""));
}

export class SaleNotFoundError extends Error {
  constructor() {
    super("Venda não encontrada.");
    this.name = "SaleNotFoundError";
  }
}

/** Converte um item do pedido para o formato usado no painel. */
function toSaleItem(row) {
  return {
    id: row.id,
    productId: row.product_id ?? null,
    productName: row.product_name ?? "",
    unitPrice: Number(row.unit_price) || 0,
    quantity: Number(row.quantity) || 0,
  };
}

/** Converte a linha da tabela orders (com os itens) para o formato do painel. */
function toAdminSale(row, items = []) {
  return {
    id: row.id,
    status: row.status,
    total: Number(row.total) || 0,
    customerName: row.customer_name ?? "",
    customerPhone: row.customer_phone ?? "",
    shippingAddress: row.shipping_address ?? "",
    notes: row.notes ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    items: items.map(toSaleItem),
  };
}

async function getSupabase() {
  // O @supabase/auth-js lê Date.now() ao validar a sessão. Com cacheComponents +
  // partialPrefetching, cookies() pode resolver no runtime prerender; o io()
  // exclui essa leitura síncrona do prerender (em requisições reais é imediato).
  await io();
  return createClient();
}

/** Todas as vendas com seus itens, das mais novas para as mais antigas. */
export async function listAdminSales() {
  const supabase = await getSupabase();

  // Busca separada (em vez de embed) para não depender da detecção de FK pelo PostgREST.
  const [ordersResult, itemsResult] = await Promise.all([
    supabase
      .from("orders")
      .select(SALE_COLUMNS)
      .order("created_at", { ascending: false })
      .order("id", { ascending: true }),
    supabase.from("order_items").select(ITEM_COLUMNS),
  ]);

  if (ordersResult.error) throw ordersResult.error;
  if (itemsResult.error) throw itemsResult.error;

  const itemsByOrder = new Map();
  for (const row of itemsResult.data ?? []) {
    const list = itemsByOrder.get(row.order_id);
    if (list) list.push(row);
    else itemsByOrder.set(row.order_id, [row]);
  }

  return (ordersResult.data ?? []).map((row) => toAdminSale(row, itemsByOrder.get(row.id) ?? []));
}

/**
 * Atualiza a situação e os dados do cliente de uma venda.
 * Os itens do pedido não são alterados por esta ação.
 */
export async function updateAdminSale(id, payload) {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("orders")
    .update({
      status: payload.status,
      customer_name: payload.customerName,
      // Envia strings vazias em vez de null para não depender das constraints da tabela.
      customer_phone: payload.customerPhone || "",
      shipping_address: payload.shippingAddress || "",
      notes: payload.notes || "",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select(SALE_COLUMNS)
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new SaleNotFoundError();

  return toAdminSale(data);
}
