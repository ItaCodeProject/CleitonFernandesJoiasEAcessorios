"use client";

import { createContext, useContext, useMemo, useState } from "react";

import mockProducts from "@/lib/admin/products.json";

const ProductsStoreContext = createContext(null);

/** Libera da memória as fotos de `images` que não estão em `keep`. */
export function releasePhotos(images, keep = []) {
  for (const url of images ?? []) {
    if (url.startsWith("blob:") && !keep.includes(url)) URL.revokeObjectURL(url);
  }
}

/** Guarda as peças em memória no navegador. */
// TODO: ler e salvar no banco.
export function ProductsStoreProvider({ children }) {
  const [items, setItems] = useState(mockProducts);
  // Aviso mostrado no estoque depois de salvar ou excluir.
  const [notice, setNotice] = useState(null);

  const value = useMemo(() => {
    const flash = (text) => setNotice({ id: Date.now(), text });

    return {
      items,
      notice,
      clearNotice: () => setNotice(null),

      getById: (id) => items.find((item) => item.id === String(id)) ?? null,

      /** Verifica se outra peça já usa o código. */
      isCodeTaken: (code, exceptId) =>
        items.some((item) => item.code === code && item.id !== String(exceptId ?? "")),

      add(data) {
        const now = Date.now();
        // Gera um id temporário para a peça.
        const product = { ...data, id: `nova-${now}`, version: now };
        setItems((current) => [product, ...current]);
        flash(`Peça "${product.name}" cadastrada.`);
      },

      update(id, data) {
        releasePhotos(items.find((item) => item.id === String(id))?.images, data.images);
        setItems((current) =>
          current.map((item) => (item.id === String(id) ? { ...item, ...data, id: item.id, version: Date.now() } : item))
        );
        flash(`Peça "${data.name}" atualizada.`);
      },

      remove(id) {
        const product = items.find((item) => item.id === String(id));
        setItems((current) => current.filter((item) => item.id !== String(id)));
        if (!product) return;
        releasePhotos(product.images);
        flash(`Peça "${product.name}" excluída.`);
      },
    };
  }, [items, notice]);

  return <ProductsStoreContext.Provider value={value}>{children}</ProductsStoreContext.Provider>;
}

export function useProductsStore() {
  const context = useContext(ProductsStoreContext);
  if (!context) {
    throw new Error("useProductsStore deve ser usado dentro de ProductsStoreProvider");
  }
  return context;
}

