"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";

import { WhatsAppIcon } from "@/components/store/brand-icons";
import { openCart } from "@/components/store/cart/cart-events";
import { QuantityStepper } from "@/components/store/quantity-stepper";
import { getWhatsAppUrl } from "@/lib/store/contact";
import { MAX_ITEM_QUANTITY } from "@/lib/store/order-input";
import { useCart } from "@/lib/store/use-cart";

/** Quantidade, "Adicionar ao carrinho" e "Falar com o vendedor". */
export function ProductPurchase({ product, whatsappNumber }) {
  const { items, add } = useCart();
  const [quantity, setQuantity] = useState(1);

  const inCart = items.find((item) => item.productId === product.id)?.quantity ?? 0;
  const limit = Math.min(MAX_ITEM_QUANTITY, product.stock);
  const remaining = Math.max(0, limit - inCart);
  const soldOut = product.stock <= 0;
  const safeQuantity = Math.min(quantity, Math.max(1, remaining));

  function handleAdd() {
    add(product, safeQuantity);
    setQuantity(1);
    openCart();
  }

  const message = `Olá! Tenho interesse na peça ${product.name} (cód. ${product.code}).`;

  return (
    <div className="flex flex-col gap-2.5">
      {!soldOut ? (
        <div className="flex gap-2.5">
          <QuantityStepper
            label="Quantidade"
            value={safeQuantity}
            max={Math.max(1, remaining)}
            onChange={setQuantity}
            className="shrink-0"
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={remaining <= 0}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-charcoal px-3 text-sm font-semibold text-off-white transition-colors outline-none hover:bg-brand-charcoal/85 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 lg:text-base"
          >
            <ShoppingBag className="size-5" strokeWidth={1.75} aria-hidden="true" />
            {remaining <= 0 ? "Limite no carrinho" : "Adicionar ao carrinho"}
          </button>
        </div>
      ) : (
        <p className="rounded-xl bg-brand-charcoal px-4 py-3 text-center text-sm font-semibold text-brand-yellow">
          Peça esgotada. Fale com o vendedor para saber quando volta.
        </p>
      )}
      <a
        href={getWhatsAppUrl(message, whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#187a3c] text-sm font-semibold text-white transition-colors outline-none hover:bg-[#14662f] focus-visible:ring-2 focus-visible:ring-ring lg:text-base"
      >
        <WhatsAppIcon className="size-5" />
        Falar com o vendedor
      </a>
    </div>
  );
}
