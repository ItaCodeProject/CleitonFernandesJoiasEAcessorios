"use client";

import { startTransition, useActionState } from "react";

import { buttonBase } from "@/components/admin/products/button-styles";
import { FormField, errorProps } from "@/components/admin/products/form-field";
import { SaveButton } from "@/components/admin/save-button";
import { useFocusFirstError } from "@/components/admin/use-focus-first-error";
import { useSalesStore } from "@/components/admin/sales-store";
import { DialogBody, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { formatCents, formatPhone } from "@/lib/admin/format";
import { SALE_STATUS_LIST } from "@/lib/admin/sales-constants";
import { SALE_LIMITS, validateSale } from "@/lib/admin/sales-rules";
import { orderCode } from "@/lib/store/whatsapp";
import { cn } from "@/lib/utils";

/** Formulário de edição da situação e dos dados do cliente. */
// TODO: salvar no banco.
export function SaleEditForm({ sale, onSaved }) {
  const store = useSalesStore();

  async function save(_prevState, formData) {
    const { values, fieldErrors, data } = validateSale(formData);
    if (!data) return { values, fieldErrors };

    await new Promise((resolve) => setTimeout(resolve, 400)); // simula a rede
    store.update(sale.id, data);
    onSaved();
    return { values };
  }

  const [state, formAction, pending] = useActionState(save, {
    values: {
      status: sale.status,
      customerName: sale.customerName,
      customerPhone: formatPhone(sale.customerPhone),
      shippingAddress: sale.shippingAddress ?? "",
      notes: sale.notes ?? "",
    },
  });
  const { values, fieldErrors = {} } = state;
  const formRef = useFocusFirstError(state.fieldErrors);

  // Envia o formulário mantendo os valores quando há erro.
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
      <DialogHeader>
        <DialogTitle>Editar venda</DialogTitle>
        <DialogDescription>
          Pedido #{orderCode(sale.id)} · {formatCents(sale.total)}
        </DialogDescription>
      </DialogHeader>

      <DialogBody className="flex flex-col gap-4">
        <FormField id="status" label="Situação" error={fieldErrors.status}>
          <NativeSelect
            id="status"
            name="status"
            autoFocus
            defaultValue={values.status}
            {...errorProps("status", fieldErrors.status)}
          >
            {SALE_STATUS_LIST.map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </NativeSelect>
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-3">
          <FormField id="customerName" label="Cliente" error={fieldErrors.customerName}>
            <Input
              id="customerName"
              name="customerName"
              maxLength={SALE_LIMITS.customerName}
              defaultValue={values.customerName}
              {...errorProps("customerName", fieldErrors.customerName)}
            />
          </FormField>
          <FormField id="customerPhone" label="Telefone" error={fieldErrors.customerPhone}>
            <Input
              id="customerPhone"
              name="customerPhone"
              type="tel"
              inputMode="tel"
              placeholder="(33) 90000-0000"
              defaultValue={values.customerPhone}
              {...errorProps("customerPhone", fieldErrors.customerPhone)}
            />
          </FormField>
        </div>

        <FormField id="shippingAddress" label="Endereço de entrega" error={fieldErrors.shippingAddress}>
          <Input
            id="shippingAddress"
            name="shippingAddress"
            maxLength={SALE_LIMITS.shippingAddress}
            defaultValue={values.shippingAddress}
            {...errorProps("shippingAddress", fieldErrors.shippingAddress)}
          />
        </FormField>

        <FormField id="notes" label="Observações" error={fieldErrors.notes}>
          <Textarea
            id="notes"
            name="notes"
            rows={3}
            maxLength={SALE_LIMITS.notes}
            defaultValue={values.notes}
            {...errorProps("notes", fieldErrors.notes)}
          />
        </FormField>
      </DialogBody>

      <DialogFooter>
        <SaveButton pending={pending}>Salvar alterações</SaveButton>
        <DialogClose
          disabled={pending}
          className={cn(buttonBase, "h-12 border border-brand-charcoal text-brand-charcoal hover:bg-black/5")}
        >
          Cancelar
        </DialogClose>
      </DialogFooter>
    </form>
  );
}
