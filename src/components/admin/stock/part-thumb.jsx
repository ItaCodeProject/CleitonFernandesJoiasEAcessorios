import { Gem } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Miniatura da peça: primeira foto, ou um ícone padrão quando não há foto.
 * TODO: trocar <img> por <Image> quando as fotos vierem do Supabase Storage.
 */
export function PartThumb({ photo, className, iconClassName }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex shrink-0 items-center justify-center overflow-hidden bg-photo", className)}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- prévia local (blob:)
        <img src={photo} alt="" className="size-full object-cover" />
      ) : (
        <Gem className={cn("text-brand-ochre", iconClassName)} strokeWidth={1.5} />
      )}
    </div>
  );
}
