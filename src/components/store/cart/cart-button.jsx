"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";

import { CartDrawer } from "@/components/store/cart/cart-drawer";
import { CART_OPEN_EVENT } from "@/components/store/cart/cart-events";
import { useCart } from "@/lib/store/use-cart";
import { cn } from "@/lib/utils";

/** Ícone da sacola com a quantidade de peças. Abre o carrinho. */
export function CartButton({ className, iconClassName }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(CART_OPEN_EVENT, show);
    return () => window.removeEventListener(CART_OPEN_EVENT, show);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={count > 0 ? `Abrir carrinho, ${count} ${count === 1 ? "peça" : "peças"}` : "Abrir carrinho"}
        className={cn(
          "relative inline-flex size-11 items-center justify-center rounded-lg text-off-white outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow",
          className
        )}
      >
        <ShoppingBag className={cn("size-6", iconClassName)} strokeWidth={1.5} aria-hidden="true" />
        {count > 0 ? (
          <span
            aria-hidden="true"
            className="absolute top-1 right-0.5 flex min-w-4 items-center justify-center rounded-full bg-brand-yellow px-1 text-[0.625rem] leading-4 font-bold text-brand-charcoal"
          >
            {count > 99 ? "99+" : count}
          </span>
        ) : null}
      </button>
      <CartDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}
