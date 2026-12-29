import "server-only";

import { createClient } from "@supabase/supabase-js";

import { isProductId } from "./product-id";

export const PRODUCTS_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 48;

const PUBLIC_COLUMNS =
  "id, code, name, description, category, price, stock, images, material, weight, hoop, warranty";

// Ordenação permitida (coluna do banco + direção).
const SORTS = {
  recent: [{ column: "created_at", ascending: false }],
  "price-asc": [
    { column: "price", ascending: true },
    { column: "name", ascending: true },
  ],
  "price-desc": [
    { column: "price", ascending: false },
    { column: "name", ascending: true },
  ],
  name: [{ column: "name", ascending: true }],
};

let supabaseClient;

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Supabase não configurado: defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  // Client público (papel anon), sem sessão: a loja só lê produtos publicados.
  supabaseClient ??= createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return supabaseClient;
}

function escapeLike(text) {
  return text.replace(/[\\%_]/g, (char) => `\\${char}`);
}

/** Valor seguro para um filtro PostgREST (ex.: name.ilike."%anel%"). */
function filterValue(text) {
  const escaped = escapeLike(text).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `"${escaped}"`;
}

function readParam(searchParams, key) {
  if (typeof searchParams?.get === "function") return searchParams.get(key) ?? undefined;
  const value = searchParams?.[key];
  return Array.isArray(value) ? value[0] : value;
}

export function parseProductQuery(searchParams = {}) {
  const page = Number.parseInt(readParam(searchParams, "page"), 10);
  const pageSize = Number.parseInt(readParam(searchParams, "pageSize"), 10);
  const sort = String(readParam(searchParams, "sort") ?? "");

  return {
    q: String(readParam(searchParams, "q") ?? "").trim().slice(0, 100),
    category: String(readParam(searchParams, "category") ?? "").trim().slice(0, 60),
    sort: sort in SORTS ? sort : "recent",
    page: Number.isFinite(page) && page > 0 ? page : 1,
    pageSize:
      Number.isFinite(pageSize) && pageSize > 0
        ? Math.min(pageSize, MAX_PAGE_SIZE)
        : PRODUCTS_PAGE_SIZE,
  };
}

function toProduct(row) {
  return {
    ...row,
    weight: row.weight === null ? null : Number(row.weight),
    available: row.stock > 0,
  };
}

function applyFilters(query, { q, category }) {
  let next = query.eq("status", true);

  if (category) next = next.eq("category", category);

  if (q) {
    const term = filterValue(`%${q}%`);
    next = next.or(`name.ilike.${term},code.ilike.${term}`);
  }

  return next;
}

export async function listProducts(query = parseProductQuery()) {
  const supabase = getSupabase();

  const { count, error: countError } = await applyFilters(
    supabase.from("products").select("id", { count: "exact", head: true }),
    query
  );

  if (countError) throw countError;

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
  const page = Math.min(query.page, totalPages);
  const from = (page - 1) * query.pageSize;

  let dataQuery = applyFilters(supabase.from("products").select(PUBLIC_COLUMNS), query);

  for (const { column, ascending } of [...SORTS[query.sort], { column: "id", ascending: true }]) {
    dataQuery = dataQuery.order(column, { ascending });
  }

  const { data, error } = await dataQuery.range(from, from + query.pageSize - 1);
  if (error) throw error;

  return {
    items: (data ?? []).map(toProduct),
    total,
    page,
    totalPages,
    pageSize: query.pageSize,
  };
}

export async function getProductById(id) {
  if (!isProductId(id)) return null;

  const { data, error } = await getSupabase()
    .from("products")
    .select(PUBLIC_COLUMNS)
    .eq("id", id)
    .eq("status", true)
    .maybeSingle();

  if (error) throw error;

  return data ? toProduct(data) : null;
}

/** Categorias publicadas com a foto da primeira peça de cada uma. */
export async function listCategoryCovers() {
  const { data, error } = await getSupabase()
    .from("products")
    .select("category, name, images")
    .eq("status", true)
    .order("created_at", { ascending: false })
    .order("id", { ascending: true });

  if (error) throw error;

  const byCategory = new Map();

  for (const row of data ?? []) {
    const category = String(row.category ?? "").trim();
    if (!category || byCategory.has(category)) continue;

    byCategory.set(category, {
      category,
      image: Array.isArray(row.images) ? (row.images[0] ?? null) : null,
      productName: row.name ?? "",
    });
  }

  return [...byCategory.values()].sort((a, b) => a.category.localeCompare(b.category, "pt-BR"));
}

export async function listCategories() {
  const { data, error } = await getSupabase()
    .from("products")
    .select("category")
    .eq("status", true);

  if (error) throw error;

  return [...new Set((data ?? []).map((row) => row.category))].sort((a, b) =>
    a.localeCompare(b, "pt-BR")
  );
}
