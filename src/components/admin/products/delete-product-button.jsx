"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2 } from "lucide-react";

import { useProductsStore } from "@/components/admin/products-store";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { buttonBase } from "./button-styles";

/**
 * Botão "Excluir peça" + caixa de confirmação.
 * Remove do estado em memória (products-store).
 * TODO(drizzle): chamar a server action deleteProduct(product.id) de products/actions.js.
 */
export function DeleteProductButton({ product, className }) {
  const router = useRouter();
  const store = useProductsStore();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    setError("");
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 400)); // simula a rede
      if (!store.getById(product.id)) {
        setError("Esta peça não existe mais.");
        return;
      }
      router.push("/admin/stock");
      store.remove(product.id);
    });
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return; // não fecha no meio da exclusão
        setOpen(next);
        if (!next) setError("");
      }}
    >
      <AlertDialogTrigger
        type="button"
        className={cn(
          buttonBase,
          "h-[45px] border border-destructive px-3 text-destructive hover:bg-destructive/10 lg:h-12 lg:px-[22px]",
          className
        )}
      >
        <Trash2 className="size-[18px]" aria-hidden="true" />
        Excluir peça
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogTitle>Excluir peça?</AlertDialogTitle>
        <AlertDialogDescription>
          A peça <strong className="font-semibold text-foreground">{product.name}</strong>{" "}
          <span className="whitespace-nowrap">(Cód. {product.code})</span> será removida do estoque e da loja. Essa ação não pode ser desfeita.
        </AlertDialogDescription>

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row-reverse sm:gap-3">
          <button
            type="button"
            onClick={handleDelete}
            disabled={pending}
            className={cn(buttonBase, "h-12 bg-destructive text-white hover:bg-destructive/90")}
          >
            {pending ? (
              <LoaderCircle className="size-[18px] animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <Trash2 className="size-[18px]" aria-hidden="true" />
            )}
            {pending ? "Excluindo…" : "Excluir"}
          </button>
          <AlertDialogClose
            disabled={pending}
            className={cn(buttonBase, "h-12 border border-brand-charcoal text-brand-charcoal hover:bg-black/5")}
          >
            Cancelar
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
