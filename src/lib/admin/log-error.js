/** Serializa erros do Supabase/Next (PostgrestError não tem propriedades enumeráveis). */
export function logAdminError(context, error) {
  if (!error || typeof error === "string") {
    console.error(context, error);
    return;
  }

  console.error(
    context,
    JSON.stringify({
      name: error.name,
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
      status: error.status,
      statusCode: error.statusCode,
      cause: error.cause ? (error.cause.message ?? String(error.cause)) : undefined,
    })
  );
}
