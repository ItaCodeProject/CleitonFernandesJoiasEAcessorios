import { getProductById } from "@/lib/store/product-service";

export async function GET(_request, { params }) {
  const { id } = await params;

  try {
    const product = await getProductById(id);
    if (!product) return Response.json({ error: "Produto não encontrado." }, { status: 404 });
    return Response.json(product);
  } catch (error) {
    console.error("[api/products/:id]", error);
    return Response.json({ error: "Não foi possível carregar o produto." }, { status: 500 });
  }
}
