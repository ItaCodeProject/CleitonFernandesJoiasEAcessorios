import { isProductId } from "./product-id";

export const MAX_ORDER_ITEMS = 30;
export const MAX_ITEM_QUANTITY = 20;

function text(value, max) {
  return String(value ?? "").trim().replace(/\s+/g, " ").slice(0, max);
}

export function validateOrderInput(input) {
  const values = {
    customerName: text(input?.customerName, 80),
    customerPhone: String(input?.customerPhone ?? "").replace(/\D/g, "").slice(0, 13),
    shippingAddress: text(input?.shippingAddress, 200),
    notes: String(input?.notes ?? "").trim().slice(0, 500),
  };

  const fieldErrors = {};

  if (values.customerName.length < 2) fieldErrors.customerName = "Informe seu nome.";

  if (values.customerPhone && (values.customerPhone.length < 10 || values.customerPhone.length > 13)) {
    fieldErrors.customerPhone = "Telefone inválido. Use DDD + número.";
  }

  const rawItems = Array.isArray(input?.items) ? input.items : [];
  const quantities = new Map();

  for (const item of rawItems) {
    const productId = String(item?.productId ?? "");
    const quantity = Number(item?.quantity);
    if (!isProductId(productId) || !Number.isInteger(quantity) || quantity < 1) {
      fieldErrors.items = "Há itens inválidos no carrinho.";
      break;
    }
    quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
  }

  if (!fieldErrors.items) {
    if (quantities.size === 0) fieldErrors.items = "O carrinho está vazio.";
    else if (quantities.size > MAX_ORDER_ITEMS) fieldErrors.items = `Máximo de ${MAX_ORDER_ITEMS} produtos por pedido.`;
    else if ([...quantities.values()].some((quantity) => quantity > MAX_ITEM_QUANTITY)) {
      fieldErrors.items = `Máximo de ${MAX_ITEM_QUANTITY} unidades por produto.`;
    }
  }

  if (Object.keys(fieldErrors).length > 0) return { values, fieldErrors };

  return {
    values,
    fieldErrors,
    data: {
      ...values,
      items: [...quantities].map(([productId, quantity]) => ({ productId, quantity })),
    },
  };
}
