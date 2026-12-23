// Regras do cadastro de peça.

/** Ex.: AN-0231 */
export const CODE_REGEX = /^[A-Z]{2}-\d{4}$/;

/** "189,90" | "1.189,90" | "189.90" -> 189.9 (ou NaN) */
export function parsePrice(text) {
  const clean = String(text ?? "").trim().replace(/\s|R\$/g, "");
  const normalized = clean.includes(",") ? clean.replace(/\./g, "").replace(",", ".") : clean;
  return normalized === "" ? Number.NaN : Number(normalized);
}

/**
 * Lê e valida o FormData do formulário de peça.
 * Retorna { values, fieldErrors, data } — `data` só vem quando não há erros.
 */
export function validateProduct(formData, categories) {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    code: String(formData.get("code") ?? "").trim().toUpperCase(),
    category: String(formData.get("category") ?? ""),
    price: String(formData.get("price") ?? "").trim(),
    quantity: String(formData.get("quantity") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    published: formData.get("published") === "on",
  };

  const fieldErrors = {};
  if (!values.name) fieldErrors.name = "Informe o nome da peça.";
  if (!values.code) fieldErrors.code = "Informe o código.";
  else if (!CODE_REGEX.test(values.code)) fieldErrors.code = "Use o formato AN-0231.";
  if (!categories.includes(values.category)) fieldErrors.category = "Escolha uma categoria.";

  const price = parsePrice(values.price);
  if (!values.price) fieldErrors.price = "Informe o preço.";
  else if (!Number.isFinite(price) || price <= 0) fieldErrors.price = "Preço inválido.";

  const quantity = Number(values.quantity);
  if (values.quantity === "") fieldErrors.quantity = "Informe a quantidade.";
  else if (!Number.isInteger(quantity) || quantity < 0) fieldErrors.quantity = "Use um número inteiro (0 ou mais).";

  if (Object.keys(fieldErrors).length > 0) return { values, fieldErrors };

  return {
    values,
    fieldErrors,
    data: { ...values, price: Math.round(price * 100) / 100, quantity },
  };
}
