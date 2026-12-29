"use client";

import { useActionState, useState } from "react";
import { CircleAlert, Eye, EyeOff, LoaderCircle } from "lucide-react";

import { login } from "@/app/admin/actions";
import { useFocusFirstError } from "@/components/admin/use-focus-first-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, {});
  const [showPassword, setShowPassword] = useState(false);
  const [showRecoveryHint, setShowRecoveryHint] = useState(false);
  const { fieldErrors = {}, error } = state;
  const formRef = useFocusFirstError(state.fieldErrors);

  return (
    <div className="w-full max-w-md lg:rounded-2xl lg:border lg:border-brand-ochre/40 lg:bg-card lg:p-10 lg:shadow-[0_8px_24px_-8px_rgb(167_131_91/0.55)]">
      <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        Painel do atendente
      </p>
      <h1 className="mt-2 font-heading text-4xl leading-tight font-bold italic lg:not-italic">
        Entrar
      </h1>

      <form ref={formRef} action={formAction} noValidate className="mt-8 flex flex-col gap-5">
        {error ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>{error}</p>
          </div>
        ) : null}

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            placeholder="voce@email.com"
            defaultValue={state.email}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? "email-erro" : undefined}
            className="h-12"
          />
          {fieldErrors.email ? (
            <p id="email-erro" className="text-sm text-destructive">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Senha</Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              aria-invalid={fieldErrors.password ? true : undefined}
              aria-describedby={fieldErrors.password ? "password-erro" : undefined}
              className="h-12 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-1 my-auto inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? (
                <EyeOff className="size-5" aria-hidden="true" />
              ) : (
                <Eye className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
          {fieldErrors.password ? (
            <p id="password-erro" className="text-sm text-destructive">
              {fieldErrors.password}
            </p>
          ) : null}
        </div>

        <div className="-mt-1 flex flex-col items-end gap-2">
          {/* TODO: recuperação de senha. */}
          <button
            type="button"
            onClick={() => setShowRecoveryHint((v) => !v)}
            aria-expanded={showRecoveryHint}
            aria-controls="dica-recuperacao"
            className="rounded text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Esqueci minha senha
          </button>
          {showRecoveryHint ? (
            <p id="dica-recuperacao" className="w-full rounded-lg bg-brand-sand/60 px-3.5 py-3 text-sm">
              Peça ao administrador da loja para redefinir sua senha.
            </p>
          ) : null}
        </div>

        <Button type="submit" size="xl" disabled={pending} className="w-full font-semibold">
          {pending ? (
            <>
              <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
              Entrando…
            </>
          ) : (
            "Entrar"
          )}
        </Button>

        {process.env.NODE_ENV !== "production" ? (
          <p className="rounded-lg border border-dashed border-brand-ochre px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold">Login de teste (mock):</strong>{" "}
            admin@cleitonfernandes.com.br / joias123
          </p>
        ) : null}
      </form>
    </div>
  );
}
