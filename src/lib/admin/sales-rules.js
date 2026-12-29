// Regras da edição de venda.

import { SALE_STATUS } from "./sales-constants";

export const SALE_LIMITS = { customerName: 80, shippingAddress: 200, notes: 500 };

/** Lê e valida o formulário de edição. Retorna { values, fieldErrors, data }. */
export function validateSale(formData) {
  const text = (key) => String(formData.get(key) ?? "").trim();
  const values = {
    status: text("status"),
    customerName: text("customerName"),
    customerPhone: text("customerPhone"),
    shippingAddress: text("shippingAddress"),
    notes: text("notes"),
  };
  const phone = values.customerPhone.replace(/\D/g, "");

  const fieldErrors = {};
  if (!Object.hasOwn(SALE_STATUS, values.status)) fieldErrors.status = "Escolha uma situação.";
  if (values.customerName.length < 2) fieldErrors.customerName = "Informe o nome do cliente.";
  if (values.customerPhone && (phone.length < 10 || phone.length > 13)) {
    fieldErrors.customerPhone = "Telefone inválido. Use DDD + número.";
  }
  for (const [key, max] of Object.entries(SALE_LIMITS)) {
    if (values[key].length > max) fieldErrors[key] = `Use no máximo ${max} caracteres.`;
  }

  if (Object.keys(fieldErrors).length > 0) return { values, fieldErrors };

  return {
    values,
    fieldErrors,
    data: {
      status: values.status,
      customerName: values.customerName,
      customerPhone: phone || null,
      shippingAddress: values.shippingAddress || null,
      notes: values.notes || null,
    },
  };
}
