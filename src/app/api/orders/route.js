import { validateOrderInput } from "@/lib/store/order-input";
import { OrderError, createOrder } from "@/lib/store/order-service";
import { getStoreWhatsappNumber, orderCode } from "@/lib/store/whatsapp";

/** Serializa erros do Supabase (PostgrestError não tem propriedades enumeráveis). */
function logOrderError(context, error) {
  if (!error || typeof error === "string") {
    console.error(`[api/orders] ${context}`, error);
    return;
  }

  console.error(
    `[api/orders] ${context}`,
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

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const { fieldErrors, data } = validateOrderInput(body);
  if (!data) return Response.json({ error: "Confira os dados do pedido.", fieldErrors }, { status: 422 });

  const whatsappNumber = getStoreWhatsappNumber();
  if (!whatsappNumber) {
    console.error("[api/orders] WHATSAPP_NUMBER não configurado.");
    return Response.json({ error: "Não foi possível enviar o pedido agora." }, { status: 503 });
  }

  try {
    const { order, items, whatsappUrl } = await createOrder(data, whatsappNumber);
    return Response.json(
      {
        orderId: order.id,
        code: orderCode(order.id),
        total: order.total,
        items,
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof OrderError) {
      return Response.json({ error: error.message, ...error.details }, { status: 409 });
    }
    logOrderError("criar pedido", error);
    return Response.json({ error: "Não foi possível enviar o pedido agora." }, { status: 500 });
  }
}
