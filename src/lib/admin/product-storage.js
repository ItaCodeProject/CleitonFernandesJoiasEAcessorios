import "server-only";

import { createClient } from "@/lib/supabase/server";
import {
  FILE_TOKEN_PREFIX,
  IMAGE_FILE_TYPES,
  MAX_IMAGE_FILE_MB,
} from "@/lib/admin/product-rules";

// Bucket público criado pelo script supabase/setup.sql.
const BUCKET = "products";
const FILE_FIELD_PREFIX = "photoFile:";

const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function isFileToken(token) {
  return String(token).startsWith(FILE_TOKEN_PREFIX);
}

function storageErrorMessage(error) {
  const text = `${error?.message ?? ""} ${error?.error ?? ""}`.toLowerCase();

  if (text.includes("bucket not found")) {
    return 'O bucket "products" não existe no Supabase Storage. Rode o script supabase/setup.sql.';
  }

  if (
    text.includes("row-level security") ||
    text.includes("not allowed") ||
    text.includes("permission") ||
    error?.statusCode === "403" ||
    error?.status === 403
  ) {
    return 'Sem permissão para enviar fotos ao Storage. Verifique as políticas do bucket "products".';
  }

  return "Não foi possível enviar as fotos. Tente novamente.";
}

/**
 * Troca os marcadores `file:<id>` pelos arquivos enviados no FormData,
 * faz upload para o Supabase Storage e devolve as URLs públicas na mesma ordem.
 */
export async function uploadProductPhotos(formData, tokens) {
  const files = tokens.filter(isFileToken).map((token) => ({
    token,
    file: formData.get(`${FILE_FIELD_PREFIX}${token}`),
  }));

  for (const { file } of files) {
    if (!(file instanceof File) || file.size === 0) {
      return { error: "Não foi possível ler uma das fotos. Escolha a foto novamente." };
    }
    if (!IMAGE_FILE_TYPES.includes(file.type)) {
      return { error: "Use fotos JPG, PNG ou WebP." };
    }
    if (file.size > MAX_IMAGE_FILE_MB * 1024 * 1024) {
      return { error: `Cada foto pode ter até ${MAX_IMAGE_FILE_MB} MB.` };
    }
  }

  if (files.length === 0) {
    return { images: tokens, uploadedPaths: [] };
  }

  const supabase = await createClient();
  const uploadedByToken = new Map();
  const uploadedPaths = [];

  for (const { token, file } of files) {
    const path = `${crypto.randomUUID()}.${EXTENSIONS[file.type]}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

    if (error) {
      console.error("[admin/products] upload de foto", error);
      await removeUploadedPhotos(uploadedPaths);
      return { error: storageErrorMessage(error) };
    }

    uploadedPaths.push(path);
    uploadedByToken.set(token, supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
  }

  return {
    images: tokens.map((token) => uploadedByToken.get(token) ?? token),
    uploadedPaths,
  };
}

/** Remove arquivos do bucket pelos caminhos internos (usado quando o salvamento falha). */
export async function removeUploadedPhotos(paths) {
  const list = (paths ?? []).filter(Boolean);
  if (list.length === 0) return;

  try {
    const supabase = await createClient();
    await supabase.storage.from(BUCKET).remove(list);
  } catch (error) {
    console.error("[admin/products] limpar fotos enviadas", error);
  }
}

/** Extrai o caminho interno de uma URL pública do bucket de produtos. */
function storedPath(url) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  if (!base || typeof url !== "string") return null;

  const prefix = `${base}/storage/v1/object/public/${BUCKET}/`;
  if (!url.startsWith(prefix)) return null;

  const path = url.slice(prefix.length).split("?")[0];
  try {
    return decodeURIComponent(path);
  } catch {
    return null;
  }
}

/** Remove do Storage as fotos enviadas pelo painel (URLs de outros domínios são ignoradas). */
export async function removeStoredPhotos(urls) {
  const paths = (urls ?? []).map(storedPath).filter(Boolean);
  if (paths.length === 0) return;
  await removeUploadedPhotos(paths);
}
