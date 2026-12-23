import { buildStockCsv, stockCsvFilename } from "@/lib/admin/stock-query";
import { getStockForExport, parseStockQuery } from "@/lib/admin/stock-service";

/**
 * GET /admin/stock/export?q=&filter=
 * Relatório CSV com TODAS as peças do filtro atual, lidas do servidor.
 * TODO(supabase): exigir sessão de atendente antes de responder.
 */
export async function GET(request) {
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
