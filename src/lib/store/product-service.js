import "server-only";

import { and, asc, count, desc, eq, ilike, or } from "drizzle-orm";

import { db } from "../../../db";
import { products } from "../../../db/schema";
import { isProductId } from "./product-id";

export const PRODUCTS_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 48;

const SORTS = {
  recent: [desc(products.createdAt)],
  "price-asc": [asc(products.price), asc(products.name)],
  "price-desc": [desc(products.price), asc(products.name)],
  name: [asc(products.name)],
};

const publicColumns = {
  id: products.id,
  code: products.code,
  name: products.name,
  description: products.description,
  category: products.category,
  price: products.price,
  stock: products.stock,
  images: products.images,
  material: products.material,
  weight: products.weight,
  hoop: products.hoop,
  warranty: products.warranty,
};

function escapeLike(text) {
  return text.replace(/[\\%_]/g, (char) => `\\${char}`);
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

export async function listProducts(query = parseProductQuery()) {
  const filters = [eq(products.status, true)];

  if (query.category) filters.push(eq(products.category, query.category));

  if (query.q) {
    const term = `%${escapeLike(query.q)}%`;
    filters.push(or(ilike(products.name, term), ilike(products.code, term)));
  }

  const where = and(...filters);

  const [{ total }] = await db.select({ total: count() }).from(products).where(where);
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
  const page = Math.min(query.page, totalPages);

  const rows = await db
    .select(publicColumns)
    .from(products)
    .where(where)
    .orderBy(...SORTS[query.sort], asc(products.id))
    .limit(query.pageSize)
    .offset((page - 1) * query.pageSize);

  return {
    items: rows.map(toProduct),
    total,
    page,
    totalPages,
    pageSize: query.pageSize,
  };
}

export async function getProductById(id) {
  if (!isProductId(id)) return null;

  const [row] = await db
    .select(publicColumns)
    .from(products)
    .where(and(eq(products.id, id), eq(products.status, true)))
    .limit(1);

  return row ? toProduct(row) : null;
}

export async function listCategories() {
  const rows = await db
    .selectDistinct({ category: products.category })
    .from(products)
    .where(eq(products.status, true))
    .orderBy(asc(products.category));

  return rows.map((row) => row.category);
}
