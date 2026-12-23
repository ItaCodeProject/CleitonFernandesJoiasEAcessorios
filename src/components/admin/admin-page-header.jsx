import { cn } from "@/lib/utils";

/** Cabeçalho das páginas do painel, com título e ações (`children`). */
export function AdminPageHeader({ title, children, className }) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div>
        <p className="hidden text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase lg:block">
          Painel do atendente
        </p>
        <h1 className="sr-only font-heading text-4xl font-bold lg:not-sr-only">
          {title}
        </h1>
      </div>
      {children ? <div className="hidden items-center gap-3 lg:flex">{children}</div> : null}
    </div>
  );
}
