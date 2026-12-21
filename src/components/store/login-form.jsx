"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { loginCustomer } from "@/app/login/actions";
import { getWhatsAppUrl } from "@/lib/store/contact";

const labelClassName = "text-sm font-semibold";
const inputClassName =
  "h-12 w-full rounded-xl border border-brand-ochre bg-brand-sand px-3.5 text-base outline-none placeholder:text-charcoal-mid focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive lg:shadow-[0_0_6px_rgb(167_131_91/0.5)]";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginCustomer, {});
  const [showPassword, setShowPassword] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const { email, fieldErrors = {}, error } = state;
  const PasswordIcon = showPassword ? EyeOff : Eye;

  return (
    <div className="w-full max-w-md lg:max-w-[477px] lg:rounded-3xl lg:border lg:border-brand-ochre/50 lg:bg-brand-linen lg:p-10 lg:shadow-[4px_4px_5px_rgb(167_131_91/0.9)]">
      <p className="text-xs font-semibold tracking-[0.15em] text-charcoal-mid uppercase">
        Área do cliente
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold italic lg:text-[2.625rem] lg:leading-tight lg:font-semibold lg:not-italic">
        Entrar
      </h1>

      <form action={formAction} noValidate className="mt-7 flex flex-col gap-5">
        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClassName}>
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="voce@email.com"
            defaultValue={email}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? "email-erro" : undefined}
            className={inputClassName}
          />
          {fieldErrors.email ? (
            <p id="email-erro" role="alert" className="text-sm text-destructive">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className={labelClassName}>
            Senha
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              aria-invalid={fieldErrors.password ? true : undefined}
              aria-describedby={fieldErrors.password ? "senha-erro" : undefined}
              className={`${inputClassName} pr-12`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute inset-y-0 right-0.5 my-auto inline-flex size-11 items-center justify-center rounded-lg text-charcoal-mid outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <PasswordIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
          {fieldErrors.password ? (
            <p id="senha-erro" role="alert" className="text-sm text-destructive">
              {fieldErrors.password}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col items-end gap-2">
          {/* TODO(supabase): trocar pelo fluxo de recuperação de senha. */}
          <button
            type="button"
            aria-expanded={showRecovery}
            aria-controls="recuperar-senha"
            onClick={() => setShowRecovery((visible) => !visible)}
            className="rounded text-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Esqueci minha senha
          </button>
          <p
            id="recuperar-senha"
            hidden={!showRecovery}
            className="w-full rounded-xl bg-photo px-3.5 py-3 text-sm"
          >
            Ainda não é possível redefinir a senha pelo site.{" "}
            <a
              href={getWhatsAppUrl("Olá! Esqueci a senha da minha conta no site.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              Fale com o vendedor
            </a>
            .
          </p>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="h-12 rounded-xl bg-brand-yellow text-base font-semibold transition-colors outline-none hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 lg:text-sm"
        >
          {pending ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </div>
  );
}
