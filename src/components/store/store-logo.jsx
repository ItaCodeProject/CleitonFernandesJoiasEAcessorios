import Image from "next/image";

import { cn } from "@/lib/utils";

const LOGO_SRC = "/images/home/logo.svg";

/** Logo oficial da marca. O tamanho vem da classe recebida por quem usa o componente. */
export function StoreLogo({
  className,
  alt = "Cleiton Fernandes, joias e acessórios",
  preload = false,
}) {
  return (
    <span
      className={cn(
        "inline-flex aspect-square shrink-0 items-center justify-center",
        className
      )}>
      <Image
        src={LOGO_SRC}
        alt={alt}
        width={1084}
        height={1084}
        unoptimized
        preload={preload}
        className='size-full object-contain'
      />
    </span>
  );
}
