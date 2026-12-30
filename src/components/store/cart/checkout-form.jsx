"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { WhatsAppIcon } from "@/components/store/brand-icons";

const labelClassName = "text-sm font-semibold";
const inputClassName =
  "w-full rounded-xl border border-brand-ochre bg-brand-sand px-3.5 text-base outline-none placeholder:text-charcoal-mid focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive";

function Field({ id, label, optional, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClassName}>
        {label}
        {optional ? <span className="font-normal text-charcoal-mid"> (opcional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-erro`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Dados do cliente para o pedido. O envio cria o pedido em /api/orders,
 * que devolve o link do WhatsApp com a mensagem pronta.
 */
export function CheckoutForm({ onSubmit, pending, fieldErrors = {} }) {
  const [values, setValues] = useState({
    customerName: "",
    customerPhone: "",
    shippingAddress: "",
    notes: "",
  });

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `${name}-erro` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(values);
      }}
      className="flex flex-col gap-4"
    >
      <Field id="customerName" label="Seu nome" error={fieldErrors.customerName}>
        <input {...bind("customerName")} autoComplete="name" required className={`${inputClassName} h-12`} />
      </Field>
      <Field id="customerPhone" label="Telefone com DDD" optional error={fieldErrors.customerPhone}>
        <input
          {...bind("customerPhone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(33) 99999-9999"
          className={`${inputClassName} h-12`}
        />
      </Field>
      <Field id="shippingAddress" label="Endereço de entrega" optional>
        <input {...bind("shippingAddress")} autoComplete="street-address" className={`${inputClassName} h-12`} />
      </Field>
      <Field id="notes" label="Observações" optional>
        <textarea {...bind("notes")} rows={3} className={`${inputClassName} resize-none py-3`} />
      </Field>
      <button
        type="submit"
        disabled={pending}
        className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#187a3c] text-base font-semibold text-white transition-colors outline-none hover:bg-[#14662f] focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <WhatsAppIcon className="size-5" />
        )}
        {pending ? "Enviando pedido…" : "Enviar pedido pelo WhatsApp"}
      </button>
    </form>
  );
}
