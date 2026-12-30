import { Gem } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Foto da peça, ou o ícone padrão quando a peça não tem foto.
 * TODO: trocar <img> por <Image> quando as fotos vierem do Supabase Storage.
 */
export function ProductImage({ src, alt = "", className, iconClassName }) {
  return (
    <div className={cn("flex items-center justify-center overflow-hidden bg-photo", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- fotos externas, ainda sem domínio fixo
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : (
        <Gem
          className={cn("size-11 text-brand-ochre", iconClassName)}
          strokeWidth={1}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
