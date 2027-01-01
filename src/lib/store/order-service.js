import "server-only";

import { getServiceRoleClient } from "@/lib/supabase/service-role";
import { buildOrderMessage, buildWhatsappUrl } from "./whatsapp";

export class OrderError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "OrderError";
    this.details = details;
  }
}

export async function createOrder(data, whatsappNumber) {
  const supabase = getServiceRoleClient();
  const ids = data.items.map((item) => item.productId);

  const { data: found, error: productsError } = await supabase
    .from("products")
    .select("id, name, code, price, stock")
    .in("id", ids)
    .eq("status", true);

  if (productsError) throw productsError;

  const byId = new Map((found ?? []).map((product) => [product.id, product]));

  const unavailable = ids.filter((id) => !byId.has(id));
  if (unavailable.length > 0) {
    throw new OrderError("Alguns produtos não estão mais disponíveis.", { unavailable });
  }

  const insufficient = data.items
    .filter((item) => byId.get(item.productId).stock < item.quantity)
    .map((item) => ({ productId: item.productId, available: byId.get(item.productId).stock }));
  if (insufficient.length > 0) {
    throw new OrderError("Estoque insuficiente para alguns produtos.", { insufficient });
  }

  const lines = data.items.map((item) => {
    const product = byId.get(item.productId);
    return {
      productId: product.id,
      productName: `${product.name} (${product.code})`,
      unitPrice: product.price,
      quantity: item.quantity,
    };
  });

  const total = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  const now = new Date().toISOString();
  const orderId = crypto.randomUUID();
  const customerName = data.customerName;
  const customerPhone = data.customerPhone || "";
  const shippingAddress = data.shippingAddress || "";
  const notes = data.notes || "";

  const { data: orderRow, error: orderError } = await supabase
    .from("orders")
    .insert({
      id: orderId,
      status: "pendente",
      total,
      customer_name: customerName,
      customer_phone: customerPhone,
      shipping_address: shippingAddress,
      notes,
      created_at: now,
      updated_at: now,
    })
    .select(
      "id, status, total, customer_name, customer_phone, shipping_address, notes, created_at, updated_at"
    )
    .single();

  if (orderError) throw orderError;

  const itemRows = lines.map((line) => ({
    id: crypto.randomUUID(),
    order_id: orderRow.id,
    product_id: line.productId,
    product_name: line.productName,
    unit_price: line.unitPrice,
    quantity: line.quantity,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(itemRows);

  if (itemsError) {
    // Sem transação via REST: remove o pedido para não deixar venda sem itens.
    const { error: cleanupError } = await supabase
      .from("orders")
      .delete()
      .eq("id", orderRow.id);

    if (cleanupError) {
      console.error("[orders] falha ao remover pedido sem itens", cleanupError);
    }
    throw itemsError;
  }

  const order = {
    id: orderRow.id,
    status: orderRow.status,
    total: Number(orderRow.total) || total,
    customerName: orderRow.customer_name ?? customerName,
    customerPhone: orderRow.customer_phone ?? customerPhone,
    shippingAddress: orderRow.shipping_address ?? shippingAddress,
    notes: orderRow.notes ?? notes,
    createdAt: orderRow.created_at,
    updatedAt: orderRow.updated_at,
  };

  return {
    order,
    items: lines,
    whatsappUrl: buildWhatsappUrl(whatsappNumber, buildOrderMessage(order, lines)),
  };
}
