import Image from "next/image";

import { cn } from "@/lib/utils";

const sizes = {
  md: "size-40",
  lg: "size-72",
};

/** Logo oficial da marca. O tamanho vem da prop `size`. */
export function BrandLogo({ size = "md", className }) {
  return (
    <span className={cn("inline-flex aspect-square shrink-0 items-center justify-center", sizes[size], className)}>
      <Image
        src="/images/home/logo.svg"
        alt="Cleiton Fernandes, joias e acessórios"
        width={1084}
        height={1084}
        unoptimized
        className="size-full object-contain"
      />
    </span>
  );
}
