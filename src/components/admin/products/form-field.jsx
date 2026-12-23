import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Rótulo + campo + mensagem de erro (padrão do Figma: rótulo, 6px, campo). */
export function FormField({ id, label, error, className, children }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-erro`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Props de acessibilidade para ligar o campo à mensagem de erro. */
export function errorProps(id, error) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-erro` : undefined,
  };
}
