import Link from "next/link";

import { LoginForm } from "@/components/store/login-form";
import { StoreLogo } from "@/components/store/store-logo";

export const metadata = { title: "Entrar | Cleiton Fernandes" };

export default function Login() {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-[45fr_55fr] lg:grid-rows-1">
      <header className="flex items-center justify-center bg-brand-charcoal px-6 py-6">
        <Link
          href="/"
          aria-label="Ir para a página inicial"
          className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-8 focus-visible:ring-offset-brand-charcoal"
        >
          {/* Celular: nome em Playfair itálico. Desktop: assinatura manuscrita. */}
          <StoreLogo nameClassName="mt-2 font-heading text-3xl font-bold italic lg:mt-1 lg:font-script lg:text-[2.5rem] lg:font-normal lg:not-italic" />
        </Link>
      </header>
      <main className="flex items-start justify-center bg-brand-linen px-6 py-12 sm:pt-24 lg:items-center lg:bg-brand-sand lg:py-10">
        <LoginForm />
      </main>
    </div>
  );
}
