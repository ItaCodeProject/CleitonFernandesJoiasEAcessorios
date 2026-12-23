import Link from "next/link";
import { Pencil } from "lucide-react";

import { cn } from "@/lib/utils";

export function EditLink({ item, className }) {
  return (
    <Link
      href={`/admin/products/${item.id}/edit`}
      prefetch={false}
      aria-label={`Editar ${item.name}`}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg text-brand-charcoal transition-colors outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <Pencil className="size-5" aria-hidden="true" />
    </Link>
  );
}
