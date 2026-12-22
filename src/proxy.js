import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

import { isAdminUser } from "@/lib/supabase/admin-access";

const LOGIN_PATH = "/admin/login";
const HOME_PATH = "/admin/stock";

/**
 * Copia para o redirecionamento os cookies (sessão renovada/limpa) e os
 * cabeçalhos de cache gravados pelo Supabase na resposta atual.
 */
function redirectWithCookies(url, response) {
  const redirectResponse = NextResponse.redirect(url);

  response.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = response.headers.get(header);
    if (value) redirectResponse.headers.set(header, value);
  }

  return redirectResponse;
}

/**
 * Proxy do Next.js (antigo middleware): roda antes das rotas /admin.
 *  - renova a sessão do Supabase Auth (cookies);
 *  - bloqueia qualquer rota /admin sem admin autenticado -> /admin/login;
 *  - manda o admin autenticado que abre /admin/login direto para o painel.
 */
export async function proxy(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });

          Object.entries(headers ?? {}).forEach(([key, value]) => {
            response.headers.set(key, value);
          });
        },
      },
    }
  );

  // Importante: não inserir lógica entre createServerClient e getUser().
  // O getUser() também dispara a renovação do token quando necessário.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAdmin = isAdminUser(user);
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === LOGIN_PATH;

  if (!isAdmin && !isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN_PATH;
    url.search = "";
    return redirectWithCookies(url, response);
  }

  if (isAdmin && isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = HOME_PATH;
    url.search = "";
    return redirectWithCookies(url, response);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
