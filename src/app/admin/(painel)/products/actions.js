"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getProductById, getStockCategories } from "@/lib/admin/stock-service";
import { validateProduct } from "@/lib/admin/product-rules";
import { requireAdmin } from "@/lib/supabase/auth";

/**
 * Cadastra uma peça (usado com useActionState).
 * Retorna { values, fieldErrors } quando algo está errado, para a tela exibir.
 */
export async function createProduct(_prevState, formData) {
  await requireAdmin();
  const categories = await getStockCategories();
  const { values, fieldErrors, data } = validateProduct(formData, categories);

  if (!data) return { values, fieldErrors };

  // TODO(drizzle): db.insert(products).values(data) + upload das fotos (Supabase Storage).
  // TODO: código repetido -> return { values, fieldErrors: { code: "Já existe uma peça com esse código." } }
  await new Promise((resolve) => setTimeout(resolve, 500)); // simula a rede
  console.log("[mock] peça cadastrada:", data);

  redirect("/admin/stock");
}

/**
 * Atualiza uma peça (usado com useActionState).
 * O id vem "amarrado" pela tela: updateProduct.bind(null, id).
 */
export async function updateProduct(id, _prevState, formData) {
  await requireAdmin();
  const categories = await getStockCategories();
  const { values, fieldErrors, data } = validateProduct(formData, categories);

  if (!data) return { values, fieldErrors };

  const product = await getProductById(id);
  if (!product) return { values, fieldErrors: {}, formError: "Esta peça não existe mais." };

  // TODO(drizzle): db.update(products).set(data).where(eq(products.id, id)) + fotos (Supabase Storage).
  // TODO: código repetido em OUTRA peça -> return { values, fieldErrors: { code: "Já existe uma peça com esse código." } }
  await new Promise((resolve) => setTimeout(resolve, 500)); // simula a rede
  console.log("[mock] peça atualizada:", { id, ...data });

  revalidatePath("/admin/stock");
  redirect("/admin/stock");
}

/**
 * Exclui uma peça (usado com useActionState no diálogo de confirmação).
 * O id vem "amarrado" pela tela: deleteProduct.bind(null, id).
 * Retorna { error } quando não consegue excluir.
 */
export async function deleteProduct(id) {
  await requireAdmin();
  const product = await getProductById(id);
  if (!product) return { error: "Esta peça não existe mais." };

  // TODO(drizzle): db.delete(products).where(eq(products.id, id)) + apagar as fotos do Storage.
  await new Promise((resolve) => setTimeout(resolve, 500)); // simula a rede
  console.log("[mock] peça excluída:", { id, code: product.code });

  revalidatePath("/admin/stock");
  redirect("/admin/stock");
}
