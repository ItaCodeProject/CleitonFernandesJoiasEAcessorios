import { BrandLogo } from "@/components/admin/brand-logo";
import { LoginForm } from "@/components/admin/login-form";

export const metadata = { title: "Entrar" };

export default function Login() {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-[45fr_55fr] lg:grid-rows-1">
      <div className="flex items-center justify-center bg-brand-charcoal px-6 py-8 lg:py-0">
        <BrandLogo variant="serif" className="lg:hidden" />
        <BrandLogo size="lg" className="hidden lg:inline-flex" />
      </div>
      <main className="flex items-start justify-center bg-card px-6 py-10 lg:items-center lg:bg-background lg:px-10 lg:py-0">
        <LoginForm />
      </main>
    </div>
  );
}
