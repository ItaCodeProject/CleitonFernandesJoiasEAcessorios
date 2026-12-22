"use server";

import { redirect } from "next/navigation";

import { isAdminUser } from "@/lib/supabase/admin-access";
import { createClient } from "@/lib/supabase/server";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

/**
 * Login do admin (usado com useActionState).
 * Retorna { email, fieldErrors?, error? } para a tela exibir.
 */
export async function login(_prevState, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const fieldErrors = {};
  if (!email) fieldErrors.email = "Informe seu e-mail.";
  else if (!EMAIL_REGEX.test(email)) fieldErrors.email = "Esse e-mail não parece válido.";
  if (!password) fieldErrors.password = "Informe sua senha.";

  if (Object.keys(fieldErrors).length > 0) {
    return { email, fieldErrors };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user) {
    return { email, error: "E-mail ou senha incorretos." };
  }

  // Autenticou, mas não é o admin: encerra a sessão e nega o acesso.
  if (!isAdminUser(data.user)) {
    await supabase.auth.signOut();
    return { email, error: "Esta conta não tem permissão para acessar o painel." };
  }

  redirect("/admin/stock");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
