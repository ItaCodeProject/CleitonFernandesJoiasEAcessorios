"use server";

import { revalidatePath } from "next/cache";

import { validateProduct } from "@/lib/admin/product-rules";
import {
  ProductNotFoundError,
  createAdminProduct,
  deleteAdminProduct,
  isAdminProductCodeTaken,
  updateAdminProduct,
} from "@/lib/admin/product-service";
import {
  removeStoredPhotos,
  removeUploadedPhotos,
  uploadProductPhotos,
} from "@/lib/admin/product-storage";
import { PRODUCT_CATEGORIES } from "@/lib/admin/stock-constants";
import { requireAdmin } from "@/lib/supabase/auth";
import { isProductId } from "@/lib/store/product-id";

const CODE_TAKEN = { code: "Já existe uma peça com esse código." };
const SAVE_FAILED = "Não foi possível salvar a peça. Tente novamente.";
const NO_PERMISSION =
  "Sem permissão para alterar produtos no Supabase. Rode o script supabase/setup.sql no SQL Editor e tente novamente.";

function isUniqueCodeError(error) {
  return (
    error?.code === "23505" ||
    String(error?.message ?? "").toLowerCase().includes("duplicate key")
  );
}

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
  console.error(`[admin/products] ${context}`, JSON.stringify(errorDetails(error)));
}

/** Revalida a loja e o painel depois de uma gravação bem-sucedida. */
function revalidateProducts() {
  try {
    revalidatePath("/", "layout");
  } catch (error) {
    // A peça já foi salva; uma falha de revalidação não deve virar erro de salvamento.
    logError("revalidar", error);
  }
}

/** Cadastra (sem id) ou atualiza (com id) uma peça no Supabase. */
export async function saveProductAction(formData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const isEdit = Boolean(id);

  const { values, fieldErrors, data } = validateProduct(formData, PRODUCT_CATEGORIES);
  if (!data) return { ok: false, values, fieldErrors };

  if (isEdit && !isProductId(id)) {
    return { ok: false, values, fieldErrors: {}, error: "Peça inválida." };
  }

  try {
    if (await isAdminProductCodeTaken(data.code, isEdit ? id : null)) {
      return { ok: false, values, fieldErrors: CODE_TAKEN };
    }
  } catch (error) {
    logError("conferir código", error);
    if (isPermissionError(error)) {
      return { ok: false, values, fieldErrors: {}, error: NO_PERMISSION };
    }
    return { ok: false, values, fieldErrors: {}, error: SAVE_FAILED };
  }

  // Fotos por arquivo: envia ao Storage e troca o marcador pela URL pública.
  let upload;
  try {
    upload = await uploadProductPhotos(formData, data.images);
  } catch (error) {
    logError("enviar fotos", error);
    return {
      ok: false,
      values,
      fieldErrors: { images: "Não foi possível enviar as fotos. Tente novamente." },
    };
  }

  if (upload.error) {
    return { ok: false, values, fieldErrors: { images: upload.error } };
  }

  const payload = { ...data, images: upload.images };

  try {
    const product = isEdit
      ? await updateAdminProduct(id, payload)
      : await createAdminProduct(payload);

    revalidateProducts();

    return { ok: true, product, values };
  } catch (error) {
    await removeUploadedPhotos(upload.uploadedPaths);
    logError("salvar", error);

    if (isUniqueCodeError(error)) {
      return { ok: false, values, fieldErrors: CODE_TAKEN };
    }
    if (error instanceof ProductNotFoundError) {
      return { ok: false, values, fieldErrors: {}, error: "Esta peça não existe mais." };
    }
    if (isPermissionError(error)) {
      return { ok: false, values, fieldErrors: {}, error: NO_PERMISSION };
    }
    return { ok: false, values, fieldErrors: {}, error: SAVE_FAILED };
  }
}

/** Exclui uma peça do Supabase. */
export async function deleteProductAction(id) {
  await requireAdmin();

  const productId = String(id ?? "").trim();
  if (!isProductId(productId)) {
    return { ok: false, error: "Esta peça não existe mais." };
  }

  try {
    const removed = await deleteAdminProduct(productId);
    if (!removed) {
      return { ok: false, error: "Esta peça não existe mais." };
    }

    // Limpa as fotos enviadas pelo painel (links externos são ignorados).
    await removeStoredPhotos(removed.images);
    revalidateProducts();

    return { ok: true };
  } catch (error) {
    logError("excluir", error);
    if (isPermissionError(error)) {
      return {
        ok: false,
        error: "Sem permissão para excluir produtos no Supabase. Verifique as políticas da tabela.",
      };
    }
    return { ok: false, error: "Não foi possível excluir a peça. Tente novamente." };
  }
}
