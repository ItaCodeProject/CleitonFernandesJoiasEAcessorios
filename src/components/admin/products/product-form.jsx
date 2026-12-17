"use client";

import { startTransition, useActionState, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle } from "lucide-react";

import { useProductsStore } from "@/components/admin/products-store";
import { validateProduct } from "@/lib/admin/product-rules";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { buttonBase } from "./button-styles";
import { DeleteProductButton } from "./delete-product-button";
import { FormField, errorProps } from "./form-field";
import { PhotoPicker } from "./photo-picker";

/** Cartão do desktop (mesmo estilo que o formulário já tinha). */
const cardDesktop = "lg:rounded-2xl lg:border lg:border-brand-ochre/40 lg:bg-card";

/** Peça salva -> valores do formulário (preço "189,90", quantidade em texto). */
function toFormValues(product) {
  if (!product) return {};
  return {
    name: product.name,
    code: product.code,
    category: product.category,
    price: product.price.toFixed(2).replace(".", ","),
    quantity: String(product.quantity),
    description: product.description ?? "",
    published: product.published ?? true,
  };
}

/**
 * Formulário de peça.
 * Sem `product`: cadastro (Nova peça). Com `product`: edição, com o botão "Excluir peça".
 * Valida e salva no estado em memória (products-store).
 * TODO(drizzle): trocar `saveInMemory` pelas server actions de products/actions.js
 * (createProduct / updateProduct.bind(null, id)).
 */
export function ProductForm(props) {
  // Troca a `key` depois de cadastrar para limpar o formulário.
  const [formKey, setFormKey] = useState(0);
  return <ProductFormContent key={formKey} {...props} onCreated={() => setFormKey((k) => k + 1)} />;
}

function ProductFormContent({ categories, product, onCreated }) {
  const isEdit = Boolean(product);
  const router = useRouter();
  const store = useProductsStore();
  const [photos, setPhotos] = useState(() => product?.photos ?? []);

  async function saveInMemory(_prevState, formData) {
    const { values, fieldErrors, data } = validateProduct(formData, categories);
    if (!data) return { values, fieldErrors };

    if (store.isCodeTaken(data.code, product?.id)) {
      return { values, fieldErrors: { code: "Já existe uma peça com esse código." } };
    }

    await new Promise((resolve) => setTimeout(resolve, 400)); // simula a rede
    if (isEdit) {
      store.update(product.id, { ...data, photos });
    } else {
      store.add({ ...data, photos });
      onCreated();
    }

    router.push("/admin/stock");
    return { values };
  }

  const [state, formAction, pending] = useActionState(saveInMemory, { values: toFormValues(product) });
  const { values = {}, fieldErrors = {} } = state;

  // Envia sem o reset automático do <form action>, mantendo os valores quando há erro.
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-1 flex-col lg:max-w-5xl lg:flex-none"
    >
      {/* Mobile: uma coluna (fotos, dados, publicar), como no Figma mobile.
          Desktop: 2 cartões, dados à esquerda e Fotos + Publicar à direita (Figma "07 · Nova peça").
          No mobile os cartões usam `contents`, e a ordem vem das classes `order-*`. */}
      <div className="flex flex-1 flex-col gap-4 bg-card p-4 lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(17rem,1fr)] lg:items-start lg:gap-5 lg:bg-transparent lg:p-0">
        {/* Cartão da esquerda (desktop): dados da peça */}
        <div className={cn("contents lg:flex lg:flex-col lg:gap-4 lg:p-6", cardDesktop)}>
          <FormField id="name" label="Nome da peça" error={fieldErrors.name} className="order-2">
            <Input
              id="name"
              name="name"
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
                placeholder="AN-0231"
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
            <FormField id="quantity" label="Quantidade em estoque" error={fieldErrors.quantity}>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                placeholder="0"
                defaultValue={values.quantity}
                {...errorProps("quantity", fieldErrors.quantity)}
              />
            </FormField>
          </div>

          <FormField id="description" label="Descrição" className="order-2">
            <Textarea
              id="description"
              name="description"
              rows={3}
              placeholder="Descreva material, tamanho e detalhes da peça"
              defaultValue={values.description}
            />
          </FormField>
        </div>

        {/* Cartão da direita (desktop): fotos + publicar */}
        <div className={cn("contents lg:col-start-2 lg:row-start-1 lg:flex lg:flex-col lg:gap-4 lg:p-6", cardDesktop)}>
          <div className="order-1">
            <PhotoPicker photos={photos} onChange={setPhotos} />
          </div>

          <div className="order-3 flex items-center justify-between gap-4 rounded-lg border border-input bg-background p-3.5">
            <div>
              <p id="published-label" className="text-sm font-semibold">
                Publicar na loja
              </p>
              <p className="text-xs text-muted-foreground">Peças sem estoque aparecem como esgotadas</p>
            </div>
            <Switch
              name="published"
              aria-labelledby="published-label"
              defaultChecked={values.published ?? true}
            />
          </div>
        </div>
      </div>

      {/* Mobile: ações fixas no rodapé. Desktop: botões fora dos cartões, à direita;
          na edição, Excluir fica à esquerda. */}
      <div className="sticky bottom-0 z-30 grid grid-cols-2 gap-2.5 bg-background px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:static lg:flex lg:flex-row-reverse lg:justify-start lg:gap-3 lg:bg-transparent lg:px-0 lg:pt-6 lg:pb-0">
        <button
          type="submit"
          disabled={pending}
          className={cn(buttonBase, "col-span-2 h-12 bg-brand-charcoal text-brand-linen hover:bg-black")}
        >
          {pending ? (
            <LoaderCircle className="size-[18px] animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            <Check className="size-[18px]" aria-hidden="true" />
          )}
          {pending ? "Salvando…" : isEdit ? "Salvar alterações" : "Salvar peça"}
        </button>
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
