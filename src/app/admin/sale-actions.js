"use server";

import { revalidatePath } from "next/cache";

import { validateSale } from "@/lib/admin/sales-rules";
import { SaleNotFoundError, isSaleId, updateAdminSale } from "@/lib/admin/sales-service";
import { requireAdmin } from "@/lib/supabase/auth";

const SAVE_FAILED = "Não foi possível salvar a venda. Tente novamente.";
const NO_PERMISSION =
  "Sem permissão para alterar vendas no Supabase. Rode o script supabase/setup.sql no SQL Editor e tente novamente.";

function isPermissionError(error) {
  const text = String(error?.message ?? "").toLowerCase();
  return (
    error?.code === "42501" ||
    error?.status === 401 ||
    error?.status === 403 ||
    text.includes("permission denied") ||
    text.includes("row-level security")
  );
}

/** Serializa erros do Supabase/Next (que costumam não ter propriedades enumeráveis). */
function errorDetails(error) {
  if (!error) return String(error);
  if (typeof error === "string") return error;
  return {
    name: error.name,
    message: error.message,
    code: error.code,
    details: error.details,
    hint: error.hint,
    status: error.status,
    statusCode: error.statusCode,
    cause: error.cause ? (error.cause.message ?? String(error.cause)) : undefined,
  };
}

function logError(context, error) {
  console.error(`[admin/sales] ${context}`, JSON.stringify(errorDetails(error)));
}

/** Revalida a loja e o painel depois de uma edição bem-sucedida. */
function revalidateSales() {
  try {
    revalidatePath("/", "layout");
  } catch (error) {
    // A venda já foi salva; uma falha de revalidação não deve virar erro de salvamento.
    logError("revalidar", error);
  }
}

/** Atualiza a situação e os dados do cliente de uma venda no Supabase. */
export async function saveSaleAction(formData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const { values, fieldErrors, data } = validateSale(formData);

  if (!isSaleId(id)) {
    return { ok: false, values, fieldErrors, error: "Venda inválida." };
  }
  if (!data) return { ok: false, values, fieldErrors };

  try {
    const sale = await updateAdminSale(id, data);
    revalidateSales();
    return { ok: true, sale, values };
  } catch (error) {
    logError("salvar", error);

    if (error instanceof SaleNotFoundError) {
      return { ok: false, values, fieldErrors: {}, error: "Esta venda não existe mais." };
    }
    if (isPermissionError(error)) {
      return { ok: false, values, fieldErrors: {}, error: NO_PERMISSION };
    }
    return { ok: false, values, fieldErrors: {}, error: SAVE_FAILED };
  }
}
