"use client";

import { useState } from "react";
import { Gem } from "lucide-react";

import { cn } from "@/lib/utils";

/** Miniatura da peça, com ícone padrão quando não há foto. */
export function PartThumb({ photo, className, iconClassName }) {
  const [brokenPhoto, setBrokenPhoto] = useState(null);

  return (
    <div
      aria-hidden="true"
      className={cn("flex shrink-0 items-center justify-center overflow-hidden bg-photo", className)}
    >
      {photo && photo !== brokenPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element -- links de qualquer domínio
        <img
          src={photo}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setBrokenPhoto(photo)}
          className="size-full object-cover"
        />
      ) : (
        <Gem className={cn("text-brand-ochre", iconClassName)} strokeWidth={1.5} />
      )}
    </div>
  );
}
