import Link from "next/link";
import { Pencil } from "lucide-react";

import { iconButton } from "@/components/admin/products/button-styles";
import { cn } from "@/lib/utils";

export function EditLink({ item, className }) {
  return (
    <Link
      href={`/admin/products/${item.id}/edit`}
      prefetch={false}
      aria-label={`Editar ${item.name}`}
      className={cn(iconButton, className)}
    >
      <Pencil className="size-5" aria-hidden="true" />
    </Link>
  );
}
