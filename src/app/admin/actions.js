"use server";

import { redirect } from "next/navigation";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

/**
 * Login mock para desenvolvimento do front-end.
 */
const MOCK_CREDENTIALS = {
  email: "admin@cleitonfernandes.com.br",
  password: "joias123",
};

/**
 * Login do atendente/gestor (usado com useActionState).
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

  // TODO(supabase): trocar este bloco por
  //   const { error } = await supabase.auth.signInWithPassword({ email, password });
  //   if (error) return { email, error: "E-mail ou senha incorretos." };
  // (cliente em src/lib/supabase/server.js, ainda vazio).
  await new Promise((resolve) => setTimeout(resolve, 500)); // simula a rede
  const ok =
    email.toLowerCase() === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password;
  if (!ok) {
    return { email, error: "E-mail ou senha incorretos." };
  }

  redirect("/admin/stock");
}

export async function logout() {
  // TODO(supabase): chamar supabase.auth.signOut() antes de redirecionar.
  redirect("/admin/login");
}
