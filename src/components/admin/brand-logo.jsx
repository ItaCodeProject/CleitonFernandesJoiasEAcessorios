import { Gem } from "lucide-react";

import { cn } from "@/lib/utils";

const sizes = {
  md: { gem: "size-5", name: "text-[1.9rem]", serifName: "text-[1.75rem]", tag: "text-[0.5625rem]" },
  lg: { gem: "size-7", name: "text-6xl", serifName: "text-5xl", tag: "text-xs" },
};

/**
 * Logo da marca montada com texto (placeholder até o arquivo oficial da logo).
 * - variant "script": assinatura manuscrita (versão desktop/sidebar)
 * - variant "serif": itálico Playfair (versão do login mobile)
 */
export function BrandLogo({ variant = "script", size = "md", className }) {
  const s = sizes[size];
  return (
    <span
      role="img"
      aria-label="Cleiton Fernandes, joias e acessórios"
      className={cn(
        "inline-flex flex-col items-center text-center leading-none text-brand-linen",
        className
      )}
    >
      <Gem aria-hidden="true" strokeWidth={1.75} className={cn("text-brand-yellow", s.gem)} />
      <span
        aria-hidden="true"
        className={cn(
          "mt-1.5",
          variant === "script"
            ? cn("font-script", s.name)
            : cn("font-heading font-bold text-white italic", s.serifName)
        )}
      >
        Cleiton Fernandes
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "mt-2 font-medium tracking-[0.3em] text-brand-yellow uppercase",
          s.tag
        )}
      >
        Joias e acessórios
      </span>
    </span>
  );
}
