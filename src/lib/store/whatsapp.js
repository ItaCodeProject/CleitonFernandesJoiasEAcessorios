import { formatPrice } from "@/lib/admin/format";

export function getStoreWhatsappNumber() {
  const digits = String(process.env.WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  return digits.length >= 10 ? digits : null;
}

export function orderCode(orderId) {
  return String(orderId).slice(0, 8).toUpperCase();
}

export function buildOrderMessage(order, items) {
  const lines = [`Olá! Gostaria de fazer o pedido #${orderCode(order.id)}:`, ""];

  for (const item of items) {
    lines.push(`- ${item.quantity}x ${item.productName} — ${formatPrice((item.unitPrice * item.quantity) / 100)}`);
  }

  lines.push("", `Total: ${formatPrice(order.total / 100)}`, "", `Nome: ${order.customerName}`);

  if (order.customerPhone) lines.push(`Telefone: ${order.customerPhone}`);
  if (order.shippingAddress) lines.push(`Endereço: ${order.shippingAddress}`);
  if (order.notes) lines.push(`Observações: ${order.notes}`);

  return lines.join("\n");
}

export function buildWhatsappUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
