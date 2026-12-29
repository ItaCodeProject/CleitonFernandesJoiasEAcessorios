"use client";

import { Trash2 } from "lucide-react";

import { ProductImage } from "@/components/store/product-image";
import { QuantityStepper } from "@/components/store/quantity-stepper";
import { formatPrice } from "@/lib/store/catalog";
import { MAX_ITEM_QUANTITY } from "@/lib/store/order-input";

export function CartItem({ item, onUpdate, onRemove }) {
  const max = Math.min(MAX_ITEM_QUANTITY, Number.isInteger(item.stock) ? item.stock : MAX_ITEM_QUANTITY);

  return (
    <li className="flex items-center gap-3 rounded-xl border border-brand-ochre/50 bg-brand-sand p-2.5 shadow-[0_2px_6px_rgb(167_131_91/0.6)]">
      <ProductImage
        src={item.image}
        className="size-[76px] shrink-0 rounded-lg"
        iconClassName="size-6"
      />
      <div className="min-w-0 flex-1">
        <p className="font-outfit text-[0.6875rem] text-charcoal-mid">Cód. {item.code}</p>
        <p className="truncate font-baskerville text-sm font-bold">{item.name}</p>
        <p className="font-heading text-base font-bold">{formatPrice(item.price * item.quantity)}</p>
        <QuantityStepper
          size="sm"
          className="mt-1"
          label={`Quantidade de ${item.name}`}
          value={item.quantity}
          max={max}
          onChange={(quantity) => onUpdate(item.productId, quantity)}
        />
      </div>
      <button
        type="button"
        aria-label={`Remover ${item.name} do carrinho`}
        onClick={() => onRemove(item.productId)}
        className="inline-flex size-10 shrink-0 items-center justify-center self-start rounded-lg text-brand-charcoal outline-none hover:bg-brand-ochre/15 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Trash2 className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </li>
  );
}
