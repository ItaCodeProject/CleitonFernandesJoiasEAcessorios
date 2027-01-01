import "server-only";

import { createClient } from "@supabase/supabase-js";

let serviceRoleClient;

/**
 * Client Supabase do servidor com a service role (ignora RLS).
 * Usado apenas em operações do servidor que precisam gravar sem sessão de usuário,
 * como o registro de pedidos da loja. Nunca expor no navegador.
 */
export function getServiceRoleClient() {
  if (serviceRoleClient) return serviceRoleClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Supabase service role não configurado: defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  serviceRoleClient = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return serviceRoleClient;
}
