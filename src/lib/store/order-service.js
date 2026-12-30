import "server-only";

import { and, eq, inArray } from "drizzle-orm";

import { db } from "../../../db";
import { orderItems, orders, products } from "../../../db/schema";
import { buildOrderMessage, buildWhatsappUrl } from "./whatsapp";

export class OrderError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "OrderError";
    this.details = details;
  }
}

export async function createOrder(data, whatsappNumber) {
  const ids = data.items.map((item) => item.productId);

  return db.transaction(async (tx) => {
    const found = await tx
      .select({
        id: products.id,
        name: products.name,
        code: products.code,
        price: products.price,
        stock: products.stock,
      })
      .from(products)
      .where(and(inArray(products.id, ids), eq(products.status, true)));

    const byId = new Map(found.map((product) => [product.id, product]));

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

    const [order] = await tx
      .insert(orders)
      .values({
        total,
        customerName: data.customerName,
        customerPhone: data.customerPhone || null,
        shippingAddress: data.shippingAddress || null,
        notes: data.notes || null,
      })
      .returning();

    await tx.insert(orderItems).values(lines.map((line) => ({ ...line, orderId: order.id })));

    return {
      order,
      items: lines,
      whatsappUrl: buildWhatsappUrl(whatsappNumber, buildOrderMessage(order, lines)),
    };
  });
}
