import { StockEmpty } from "@/components/admin/stock/stock-empty";
import { cn } from "@/lib/utils";

const retryLink =
  "mt-2 rounded-lg bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-brand-linen outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Aviso de erro ao carregar dados do Supabase, com orientação para RLS/grants. */
export function DataLoadError({ title, description, code, retryHref, className }) {
  const permissionDenied = code === "42501";

  return (
    <div className={cn("flex-1 bg-card p-4 lg:flex-none lg:bg-transparent lg:p-0", className)}>
      <StockEmpty
        title={title}
        description={permissionDenied ? description : "Confira a conexão com o Supabase e tente novamente."}
      >
        {/* Recarrega a página inteira para refazer a leitura no servidor. */}
        <a href={retryHref} className={retryLink}>
          Tentar novamente
        </a>
      </StockEmpty>
    </div>
  );
}
