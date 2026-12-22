import { buildStockCsv, stockCsvFilename } from "@/lib/admin/stock-query";
import { getStockForExport, parseStockQuery } from "@/lib/admin/stock-service";
import { getAdminUser } from "@/lib/supabase/auth";

/**
 * GET /admin/stock/export?q=&filter=
 * Relatório CSV com TODAS as peças do filtro atual, lidas do servidor.
 */
export async function GET(request) {
  const admin = await getAdminUser();
  if (!admin) {
    return new Response("Não autorizado.", {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const query = parseStockQuery(Object.fromEntries(request.nextUrl.searchParams));
  const items = await getStockForExport(query);

  return new Response(buildStockCsv(items), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${stockCsvFilename()}"`,
      "Cache-Control": "no-store",
    },
  });
}
