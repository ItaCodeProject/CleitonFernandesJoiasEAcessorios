import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { io } from "next/cache";

import { isAdminUser } from "./admin-access";
import { createClient } from "./server";

export const getAdminUser = cache(
  async () => {
    // O @supabase/auth-js compara `expires_at` com Date.now() ao ler a sessão.
    // Com cacheComponents + partialPrefetching, cookies() pode resolver durante
    // o runtime prerender e esse Date.now() seria acusado como valor instável;
    // o io() exclui a validação do prerender (em requisições reais é imediato).
    await io();

    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user || !isAdminUser(user))
      return null;

    return {
      id: user.id,
      email: user.email,
    };
  }
);

export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return user;
}
