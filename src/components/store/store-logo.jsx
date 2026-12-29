import { Gem } from "lucide-react";

import { cn } from "@/lib/utils";

/** Logo provisória montada com texto. TODO: trocar pelo arquivo oficial da logo. */
export function StoreLogo({ nameClassName, gemClassName, taglineClassName }) {
  return (
    <div
      role="img"
      aria-label="Cleiton Fernandes, joias e acessórios"
      className="flex flex-col items-center leading-none text-off-white"
    >
      <Gem className={cn("size-6 text-brand-yellow", gemClassName)} strokeWidth={1.75} aria-hidden="true" />
      <span className={cn("mt-1 font-script text-[2.5rem]", nameClassName)} aria-hidden="true">
        Cleiton Fernandes
      </span>
      <span
        className={cn(
          "mt-2 text-[0.625rem] font-medium tracking-[0.2em] text-brand-yellow uppercase",
          taglineClassName
        )}
        aria-hidden="true"
      >
        Joias e acessórios
      </span>
    </div>
  );
}
