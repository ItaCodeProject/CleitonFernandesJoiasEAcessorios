import { listProducts, parseProductQuery } from "@/lib/store/product-service";

export async function GET(request) {
  const query = parseProductQuery(request.nextUrl.searchParams);

  try {
    const result = await listProducts(query);
    return Response.json(result);
  } catch (error) {
    console.error("[api/products]", error);
    return Response.json({ error: "Não foi possível carregar os produtos." }, { status: 500 });
  }
}
