import "server-only";

import { io } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { isProductId } from "@/lib/store/product-id";

// Colunas usadas no painel (inclui status, que a loja não recebe).
const ADMIN_COLUMNS =
  "id, code, name, description, category, price, stock, status, images, material, weight, hoop, warranty, created_at, updated_at";

export class ProductNotFoundError extends Error {
  constructor() {
    super("Peça não encontrada.");
    this.name = "ProductNotFoundError";
  }
}

/** Converte a linha do banco para o formato usado no painel. */
function toAdminProduct(row) {
  return {
    ...row,
    weight: row.weight === null || row.weight === undefined ? null : Number(row.weight),
    images: Array.isArray(row.images) ? row.images : [],
    version: Date.parse(row.updated_at) || 0,
  };
}

async function getSupabase() {
  // O @supabase/auth-js lê Date.now() ao validar a sessão. Com cacheComponents +
  // partialPrefetching, cookies() pode resolver no runtime prerender; o io()
  // exclui essa leitura síncrona do prerender (em requisições reais é imediato).
  await io();
  return createClient();
}

/** Todas as peças (publicadas ou não), mais recentes primeiro. */
export async function listAdminProducts() {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("products")
    .select(ADMIN_COLUMNS)
    .order("created_at", { ascending: false })
    .order("id", { ascending: true });

  if (error) throw error;

  return (data ?? []).map(toAdminProduct);
}

/** Uma peça pelo id, ou null quando não existe. */
export async function getAdminProductById(id) {
  if (!isProductId(id)) return null;

  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("products")
    .select(ADMIN_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data ? toAdminProduct(data) : null;
}

/** Verifica se outra peça já usa o código. */
export async function isAdminProductCodeTaken(code, exceptId) {
  const supabase = await getSupabase();
  let query = supabase.from("products").select("id").eq("code", code).limit(1);

  if (exceptId) query = query.neq("id", exceptId);

  const { data, error } = await query;
  if (error) throw error;

  return (data ?? []).length > 0;
}

/** Cadastra a peça e devolve o registro salvo. */
export async function createAdminProduct(payload) {
  const supabase = await getSupabase();
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("products")
    .insert({
      ...payload,
      // Envia os padrões explicitamente para não depender dos defaults da tabela remota.
      id: crypto.randomUUID(),
      created_at: now,
      updated_at: now,
    })
    .select(ADMIN_COLUMNS)
    .single();

  if (error) throw error;

  return toAdminProduct(data);
}

/** Atualiza a peça e devolve o registro salvo. */
export async function updateAdminProduct(id, payload) {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("products")
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select(ADMIN_COLUMNS)
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new ProductNotFoundError();

  return toAdminProduct(data);
}

/** Exclui a peça. Devolve a linha removida (id e fotos) ou null se não existia. */
export async function deleteAdminProduct(id) {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select("id, images")
    .maybeSingle();

  if (error) throw error;

  return data ?? null;
}
