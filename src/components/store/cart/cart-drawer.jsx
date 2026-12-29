"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeft, MessageCircle, ShoppingBag } from "lucide-react";

import { WhatsAppIcon } from "@/components/store/brand-icons";
import { CartItem } from "@/components/store/cart/cart-item";
import { CheckoutForm } from "@/components/store/cart/checkout-form";
import { formatPrice } from "@/lib/store/catalog";
import { useCart } from "@/lib/store/use-cart";

const greenButton =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#187a3c] text-base font-semibold text-white transition-colors outline-none hover:bg-[#14662f] focus-visible:ring-2 focus-visible:ring-ring";
const darkButton =
  "inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand-charcoal text-base font-semibold text-off-white transition-colors outline-none hover:bg-brand-charcoal/85 focus-visible:ring-2 focus-visible:ring-brand-yellow";

/** Painel do carrinho: lateral no desktop, tela cheia no celular. */
export function CartDrawer({ open, onOpenChange }) {
  const cart = useCart();
  const [step, setStep] = useState("cart");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  function changeOpen(nextOpen) {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setStep("cart");
      setError(null);
      setFieldErrors({});
    }
  }

  async function submitOrder(customer) {
    setPending(true);
    setError(null);
    setFieldErrors({});
    const result = await cart.checkout(customer);
    setPending(false);

    if (result.ok && result.whatsappUrl) {
      window.location.assign(result.whatsappUrl);
      return;
    }
    setFieldErrors(result.fieldErrors ?? {});
    setError(result.error ?? "Não foi possível enviar o pedido.");
    // Itens sem estoque ou indisponíveis: volta para o carrinho para a pessoa ajustar.
    if (result.unavailable || result.insufficient || result.fieldErrors?.items) setStep("cart");
  }

  const empty = cart.items.length === 0;
  const title = step === "checkout" ? "Seus dados" : "Carrinho";

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-brand-linen text-brand-charcoal shadow-2xl outline-none transition-transform duration-200 ease-out data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none sm:max-w-[575px]">
          <header className="grid h-16 shrink-0 grid-cols-[2.75rem_1fr_2.75rem] items-center bg-brand-charcoal px-2 text-off-white lg:h-[99px] lg:px-4">
            {step === "checkout" ? (
              <button
                type="button"
                aria-label="Voltar para o carrinho"
                onClick={() => setStep("cart")}
                className="inline-flex size-11 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
              >
                <ChevronLeft className="size-7 lg:size-9" strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : (
              <Dialog.Close
                aria-label="Fechar carrinho"
                className="inline-flex size-11 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
              >
                <ChevronLeft className="size-7 lg:size-9" strokeWidth={1.75} aria-hidden="true" />
              </Dialog.Close>
            )}
            <Dialog.Title className="text-center font-heading text-xl font-semibold lg:text-[3.75rem] lg:leading-none">
              {title}
            </Dialog.Title>
          </header>

          {empty && step === "cart" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <ShoppingBag className="size-12 text-brand-ochre" strokeWidth={1.25} aria-hidden="true" />
              <p className="font-heading text-xl font-semibold">Seu carrinho está vazio</p>
              <p className="text-sm text-charcoal-mid">Escolha suas peças no catálogo.</p>
              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}
              <Link
                href="/catalog"
                onClick={() => changeOpen(false)}
                className="mt-2 inline-flex h-12 items-center rounded-xl bg-brand-yellow px-6 font-semibold outline-none hover:bg-brand-yellow/80 focus-visible:ring-2 focus-visible:ring-ring"
              >
                Ver catálogo
              </Link>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-4 py-5 lg:px-6">
                {step === "cart" ? (
                  <ul aria-label="Peças no carrinho" className="flex flex-col gap-3">
                    {cart.items.map((item) => (
                      <CartItem key={item.productId} item={item} onUpdate={cart.update} onRemove={cart.remove} />
                    ))}
                  </ul>
                ) : (
                  <>
                    <p className="mb-5 text-sm text-charcoal-mid">
                      Preencha seus dados. O pedido abre no WhatsApp com tudo pronto para o vendedor.
                    </p>
                    {error ? (
                      <p role="alert" className="mb-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm text-destructive">
                        {error}
                      </p>
                    ) : null}
                    <CheckoutForm onSubmit={submitOrder} pending={pending} fieldErrors={fieldErrors} />
                  </>
                )}
              </div>

              <div className="shrink-0 border-t border-brand-ochre/40 bg-brand-sand px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:px-6">
                <dl className="rounded-xl border border-brand-ochre/50 bg-brand-linen px-4 py-3 text-sm shadow-[0_2px_6px_rgb(167_131_91/0.5)]">
                  <div className="flex justify-between border-b border-brand-ochre/40 pb-2">
                    <dt className="text-charcoal-mid">Itens</dt>
                    <dd>
                      {cart.count} {cart.count === 1 ? "peça" : "peças"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-brand-ochre/40 py-2">
                    <dt className="text-charcoal-mid">Subtotal</dt>
                    <dd>{formatPrice(cart.subtotal)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between pt-2">
                    <dt className="text-lg font-bold lg:text-2xl">Total</dt>
                    <dd className="font-heading text-xl font-bold lg:text-2xl">{formatPrice(cart.subtotal)}</dd>
                  </div>
                </dl>
                <p className="mt-3 flex gap-2 rounded-xl border border-brand-ochre/50 bg-brand-linen px-3 py-2.5 text-xs text-charcoal-mid">
                  <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                  O valor final é combinado com o vendedor pelo WhatsApp. Não há pagamento no site.
                </p>
                {step === "cart" ? (
                  <div className="mt-4 flex flex-col gap-2.5">
                    {error ? (
                      <p role="alert" className="text-sm text-destructive">
                        {error}
                      </p>
                    ) : null}
                    <button type="button" onClick={() => setStep("checkout")} className={greenButton}>
                      <WhatsAppIcon className="size-5" />
                      Finalizar pelo WhatsApp
                    </button>
                    <Dialog.Close className={darkButton}>Continuar comprando</Dialog.Close>
                  </div>
                ) : null}
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
