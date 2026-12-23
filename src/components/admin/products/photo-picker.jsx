"use client";

import { useState } from "react";
import { Camera, ImageIcon, ImageOff, Plus, X } from "lucide-react";

import { releasePhotos } from "@/components/admin/products-store";
import { Input } from "@/components/ui/input";
import { IMAGE_FILE_TYPES, MAX_IMAGES, addImageLink, pickImageFiles } from "@/lib/admin/product-rules";
import { cn } from "@/lib/utils";
import { buttonBase } from "./button-styles";
import { errorProps } from "./form-field";

// Tamanho das miniaturas.
const tile = "size-[100px] shrink-0 lg:size-[66px] xl:size-[88px]";

/** Seleção de fotos da peça por link ou por arquivo, com miniaturas. */
// TODO: enviar as fotos para o Supabase Storage ao salvar.
export function PhotoPicker({ defaultImages = [], error: submitError, onFilesAdded }) {
  const [images, setImages] = useState(defaultImages);
  const [link, setLink] = useState("");
  const [addError, setAddError] = useState("");
  const [broken, setBroken] = useState([]); // links que não abriram

  const error = addError || (link ? submitError : "");
  const vazias = Math.max(0, 2 - images.length);

  function add() {
    const result = addImageLink(images, link);
    setAddError(result.error ?? "");
    if (result.error) return;
    setImages(result.images);
    setLink("");
  }

  function addFiles(event) {
    const { accepted, error: fileError } = pickImageFiles(Array.from(event.target.files), images.length);
    event.target.value = ""; // permite escolher a mesma foto de novo
    setAddError(fileError);
    const urls = accepted.map((file) => URL.createObjectURL(file));
    setImages([...images, ...urls]);
    onFilesAdded(urls);
  }

  function remove(url) {
    // Libera da memória a foto que não faz parte da peça salva.
    releasePhotos([url], defaultImages);
    setImages(images.filter((item) => item !== url));
    setBroken(broken.filter((item) => item !== url));
    setAddError("");
  }

  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 text-sm font-semibold">Fotos da peça</legend>

      <div className="flex gap-2 lg:flex-col xl:flex-row">
        <Input
          id="imageLink"
          name="imageLink"
          type="url"
          inputMode="url"
          autoComplete="off"
          placeholder="Cole o link da foto"
          aria-label="Link da foto"
          value={link}
          onValueChange={(value) => {
            setLink(value);
            setAddError("");
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault(); // Enter adiciona a foto em vez de salvar a peça
            add();
          }}
          {...errorProps("imageLink", error)}
        />
        <button
          type="button"
          onClick={add}
          className={cn(
            buttonBase,
            "h-11 shrink-0 border border-brand-charcoal px-3 text-brand-charcoal hover:bg-black/5"
          )}
        >
          <Plus className="size-[18px]" aria-hidden="true" />
          Adicionar
        </button>
      </div>
      {error ? (
        <p id="imageLink-erro" role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.length < MAX_IMAGES ? (
          <label
            className={`${tile} flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-brand-ochre bg-background text-xs font-medium transition-colors focus-within:border-ring focus-within:bg-muted hover:bg-muted`}
          >
            <Camera className="size-[26px] lg:size-5" strokeWidth={1.5} aria-hidden="true" />
            <span aria-hidden="true">Arquivo</span>
            <input
              type="file"
              accept={IMAGE_FILE_TYPES.join(",")}
              multiple
              aria-label="Adicionar fotos por arquivo"
              onChange={addFiles}
              className="sr-only"
            />
          </label>
        ) : null}
        {images.map((url, index) => (
          <div key={url} className={`${tile} relative overflow-hidden rounded-lg bg-photo`}>
            <input type="hidden" name="images" value={url} />
            {broken.includes(url) ? (
              <div className="flex size-full flex-col items-center justify-center gap-1 text-destructive">
                <ImageOff className="size-6 lg:size-5" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[11px] font-medium">Não abriu</span>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- links de qualquer domínio
              <img
                src={url}
                alt={`Foto ${index + 1}`}
                referrerPolicy="no-referrer"
                onError={() => setBroken((current) => [...current, url])}
                className="size-full object-cover"
              />
            )}
            <button
              type="button"
              onClick={() => remove(url)}
              aria-label={`Remover foto ${index + 1}`}
              className="absolute top-1 right-1 inline-flex size-7 items-center justify-center rounded-full bg-brand-charcoal/80 text-white outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow lg:size-6"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        ))}

        {Array.from({ length: vazias }, (_, i) => (
          <div key={i} aria-hidden="true" className={`${tile} flex items-center justify-center rounded-lg bg-photo`}>
            <ImageIcon className="size-9 text-brand-ochre lg:size-7" strokeWidth={1.5} />
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Até {MAX_IMAGES} fotos, por link ou arquivo. A primeira aparece no estoque.</p>
    </fieldset>
  );
}
