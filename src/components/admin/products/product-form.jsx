"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { saveProductAction } from "@/app/admin/product-actions";
import { useProductsStore } from "@/components/admin/products-store";
import { SaveButton } from "@/components/admin/save-button";
import { useFocusFirstError } from "@/components/admin/use-focus-first-error";
import { PRODUCT_LIMITS, centsToInput } from "@/lib/admin/product-rules";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { buttonBase } from "./button-styles";
import { DeleteProductButton } from "./delete-product-button";
import { FormField, errorProps } from "./form-field";
import { PhotoPicker } from "./photo-picker";

/** Estilo dos cartões no desktop. */
const cardDesktop = "lg:rounded-2xl lg:border lg:border-brand-ochre/40 lg:bg-card";

/** Converte a peça salva para os valores do formulário. */
function toFormValues(product) {
  if (!product) return {};
  return {
    name: product.name,
    code: product.code,
    category: product.category,
    price: centsToInput(product.price),
    stock: String(product.stock),
    material: product.material ?? "",
    weight:
      product.weight == null || Number(product.weight) === 0
        ? ""
        : String(product.weight).replace(".", ","),
    hoop: product.hoop ?? "",
    warranty: product.warranty ?? "",
    description: product.description ?? "",
    status: product.status ?? true,
  };
}

/** Formulário de cadastro e edição de peça. */
export function ProductForm({ categories, product }) {
  return (
    <ProductFormContent
      key={product ? `${product.id}-${product.version ?? 0}` : "new"}
      categories={categories}
      product={product}
    />
  );
}

function ProductFormContent({ categories, product }) {
  const isEdit = Boolean(product);
  const router = useRouter();
  const store = useProductsStore();
  // Fotos escolhidas por arquivo, ainda não enviadas ao Storage (marcador -> File).
  const pendingFiles = useRef(new Map());

  async function save(_prevState, formData) {
    for (const [token, file] of pendingFiles.current) {
      formData.append(`photoFile:${token}`, file, file.name);
    }

    const result = await saveProductAction(formData);
    if (!result.ok) {
      return {
        values: result.values ?? {},
        fieldErrors: result.fieldErrors ?? {},
        error: result.error ?? "",
      };
    }

    if (isEdit) store.update(product.id, result.product);
    else store.add(result.product);

    pendingFiles.current.clear();
    router.push("/admin/stock");
    return { values: result.values ?? {}, fieldErrors: {}, error: "" };
  }

  const [state, formAction, pending] = useActionState(save, {
    values: toFormValues(product),
    fieldErrors: {},
    error: "",
  });
  const { values = {}, fieldErrors = {}, error = "" } = state;
  const formRef = useFocusFirstError(state.fieldErrors);

  // Envia o formulário mantendo os valores quando há erro.
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-1 flex-col lg:max-w-5xl lg:flex-none"
    >
      {isEdit ? <input type="hidden" name="id" value={product.id} /> : null}

      {/* Mobile: uma coluna. Desktop: dados à esquerda, fotos e publicação à direita. */}
      <div className="flex flex-1 flex-col gap-4 bg-card p-4 lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(17rem,1fr)] lg:items-start lg:gap-5 lg:bg-transparent lg:p-0">
        {/* Dados da peça */}
        <div className={cn("contents lg:flex lg:flex-col lg:gap-4 lg:p-6", cardDesktop)}>
          <FormField id="name" label="Nome da peça" error={fieldErrors.name} className="order-2">
            <Input
              id="name"
              name="name"
              maxLength={PRODUCT_LIMITS.name}
              placeholder="Anel solitário prata 925"
              defaultValue={values.name}
              {...errorProps("name", fieldErrors.name)}
            />
          </FormField>

          <div className="order-2 grid grid-cols-2 gap-3">
            <FormField id="code" label="Código" error={fieldErrors.code}>
              <Input
                id="code"
                name="code"
                placeholder="AN-01"
                autoCapitalize="characters"
                defaultValue={values.code}
                {...errorProps("code", fieldErrors.code)}
              />
            </FormField>
            <FormField id="category" label="Categoria" error={fieldErrors.category}>
              <NativeSelect
                id="category"
                name="category"
                defaultValue={values.category ?? ""}
                {...errorProps("category", fieldErrors.category)}
              >
                <option value="" disabled>
                  Escolha
                </option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </NativeSelect>
            </FormField>
          </div>

          <div className="order-2 grid grid-cols-2 gap-3">
            <FormField id="price" label="Preço (R$)" error={fieldErrors.price}>
              <Input
                id="price"
                name="price"
                inputMode="decimal"
                placeholder="189,90"
                defaultValue={values.price}
                {...errorProps("price", fieldErrors.price)}
              />
            </FormField>
            <FormField id="stock" label="Quantidade em estoque" error={fieldErrors.stock}>
              <Input
                id="stock"
                name="stock"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                onWheel={(event) => event.currentTarget.blur()} // rolar a página não muda a quantidade
                placeholder="0"
                defaultValue={values.stock}
                {...errorProps("stock", fieldErrors.stock)}
              />
            </FormField>
          </div>

          <div className="order-2 grid grid-cols-2 gap-3">
            <FormField id="material" label="Material" error={fieldErrors.material}>
              <Input
                id="material"
                name="material"
                maxLength={PRODUCT_LIMITS.material}
                placeholder="Prata 925"
                defaultValue={values.material}
                {...errorProps("material", fieldErrors.material)}
              />
            </FormField>
            <FormField id="weight" label="Peso (g)" error={fieldErrors.weight}>
              <Input
                id="weight"
                name="weight"
                inputMode="decimal"
                placeholder="3,5"
                defaultValue={values.weight}
                {...errorProps("weight", fieldErrors.weight)}
              />
            </FormField>
          </div>

          <div className="order-2 grid grid-cols-2 gap-3">
            <FormField id="hoop" label="Tamanho / aro" error={fieldErrors.hoop}>
              <Input
                id="hoop"
                name="hoop"
                maxLength={PRODUCT_LIMITS.hoop}
                placeholder="Aro 18"
                defaultValue={values.hoop}
                {...errorProps("hoop", fieldErrors.hoop)}
              />
            </FormField>
            <FormField id="warranty" label="Garantia" error={fieldErrors.warranty}>
              <Input
                id="warranty"
                name="warranty"
                maxLength={PRODUCT_LIMITS.warranty}
                placeholder="90 dias"
                defaultValue={values.warranty}
                {...errorProps("warranty", fieldErrors.warranty)}
              />
            </FormField>
          </div>

          <FormField id="description" label="Descrição" error={fieldErrors.description} className="order-2">
            <Textarea
              id="description"
              name="description"
              rows={3}
              maxLength={PRODUCT_LIMITS.description}
              placeholder="Descreva os detalhes da peça"
              defaultValue={values.description}
              {...errorProps("description", fieldErrors.description)}
            />
          </FormField>
        </div>

        {/* Fotos e publicação */}
        <div className={cn("contents lg:col-start-2 lg:row-start-1 lg:flex lg:flex-col lg:gap-4 lg:p-6", cardDesktop)}>
          <div className="order-1">
            <PhotoPicker
              defaultImages={product?.images}
              error={fieldErrors.images}
              onFileAdded={(token, file) => pendingFiles.current.set(token, file)}
              onFileRemoved={(token) => pendingFiles.current.delete(token)}
            />
          </div>

          <div className="order-3 flex items-center justify-between gap-4 rounded-lg border border-input bg-background p-3.5">
            <div>
              <p id="status-label" className="text-sm font-semibold">
                Publicar na loja
              </p>
              <p className="text-xs text-muted-foreground">Peças sem estoque aparecem como esgotadas</p>
            </div>
            <Switch
              name="status"
              aria-labelledby="status-label"
              defaultChecked={values.status ?? true}
            />
          </div>
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mx-4 mt-4 rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive lg:mx-0"
        >
          {error}
        </p>
      ) : null}

      {/* Botões de ação, fixos no rodapé do mobile */}
      <div className="sticky bottom-0 z-30 grid grid-cols-2 gap-2.5 bg-background px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:static lg:flex lg:flex-row-reverse lg:justify-start lg:gap-3 lg:bg-transparent lg:px-0 lg:pt-6 lg:pb-0">
        <SaveButton pending={pending} className="col-span-2">
          {isEdit ? "Salvar alterações" : "Salvar peça"}
        </SaveButton>
        <Link
          href="/admin/stock"
          className={cn(
            buttonBase,
            "h-[45px] border border-brand-charcoal text-brand-charcoal hover:bg-black/5 lg:h-12",
            !isEdit && "col-span-2"
          )}
        >
          Cancelar
        </Link>
        {isEdit ? <DeleteProductButton product={product} className="lg:mr-auto" /> : null}
      </div>
    </form>
  );
}
