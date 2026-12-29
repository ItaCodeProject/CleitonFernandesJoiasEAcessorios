import { DataLoadError } from "@/components/admin/data-load-error";

/** Aviso quando o Supabase não deixa o admin ler as tabelas de vendas. */
export function SalesLoadError(props) {
  return (
    <DataLoadError
      title="Não foi possível carregar as vendas"
      description="O usuário admin ainda não tem permissão para ler as tabelas orders e order_items no Supabase. Rode o script supabase/setup.sql no SQL Editor do Supabase e tente novamente."
      retryHref="/admin/sales"
      {...props}
    />
  );
}
