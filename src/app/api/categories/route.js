import { connection } from "next/server";

import { listCategories } from "@/lib/store/product-service";

export async function GET() {
  await connection();

  try {
    return Response.json({ categories: await listCategories() });
  } catch (error) {
    console.error("[api/categories]", error);
    return Response.json({ error: "Não foi possível carregar as categorias." }, { status: 500 });
  }
}
