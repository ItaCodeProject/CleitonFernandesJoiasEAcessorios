"use server";

import { redirect } from "next/navigation";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

// Conta fictícia, aceita somente em desenvolvimento.
const MOCK_CUSTOMER = { email: "cliente@email.com", password: "cliente123" };

/**
 * Login do cliente (usado com useActionState).
 * Retorna { email, fieldErrors?, error? } para a tela exibir.
 */
export async function loginCustomer(_prevState, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const fieldErrors = {};
  if (!email) fieldErrors.email = "Informe seu e-mail.";
  else if (!EMAIL_REGEX.test(email)) fieldErrors.email = "Esse e-mail não parece válido.";
  if (!password) fieldErrors.password = "Informe sua senha.";
  if (Object.keys(fieldErrors).length > 0) return { email, fieldErrors };

  // TODO(supabase): trocar o restante da validação por signInWithPassword({ email, password }).
  // Hoje nenhuma sessão é criada: o login só confere os dados e redireciona.
  if (process.env.NODE_ENV === "production") {
    return { email, error: "O login ainda não está disponível. Tente novamente mais tarde." };
  }
  if (email.toLowerCase() !== MOCK_CUSTOMER.email || password !== MOCK_CUSTOMER.password) {
    return { email, error: "E-mail ou senha incorretos." };
  }

  redirect("/catalog");
}
