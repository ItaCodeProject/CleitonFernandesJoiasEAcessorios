"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, ImageIcon, ImageOff, Plus, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  FILE_TOKEN_PREFIX,
  IMAGE_FILE_TYPES,
  MAX_IMAGES,
  addImageLink,
  pickImageFiles,
} from "@/lib/admin/product-rules";
import { cn } from "@/lib/utils";
import { buttonBase } from "./button-styles";
import { errorProps } from "./form-field";

// Tamanho das miniaturas.
const tile = "size-[100px] shrink-0 lg:size-[66px] xl:size-[88px]";

/**
 * Seleção de fotos da peça por link ou por arquivo, com miniaturas.
 * Links vão direto para `images`; arquivos viram o marcador `file:<id>`
 * e são enviados ao Supabase Storage ao salvar o formulário.
 */
export function PhotoPicker({ defaultImages = [], error: submitError, onFileAdded, onFileRemoved }) {
  const [entries, setEntries] = useState(() =>
    defaultImages.map((url) => ({ token: url, preview: url, isFile: false }))
  );
  const [link, setLink] = useState("");
  const [addError, setAddError] = useState("");
  const [broken, setBroken] = useState([]); // tokens que não abriram

  const error = addError || submitError || "";
  const vazias = Math.max(0, 2 - entries.length);

  // Libera as prévias em memória (blob:) quando as fotos saem da tela.
  const entriesRef = useRef(entries);
  useEffect(() => {
    entriesRef.current = entries;
  }, [entries]);
  useEffect(
    () => () => {
      for (const entry of entriesRef.current) {
        if (entry.isFile) URL.revokeObjectURL(entry.preview);
      }
    },
    []
  );

  function add() {
    const result = addImageLink(entries.map((entry) => entry.token), link);
    setAddError(result.error ?? "");
    if (result.error) return;
    setEntries((current) => [...current, { token: result.images.at(-1), preview: result.images.at(-1), isFile: false }]);
    setLink("");
  }

  function addFiles(event) {
    const { accepted, error: fileError } = pickImageFiles(Array.from(event.target.files), entries.length);
    event.target.value = ""; // permite escolher a mesma foto de novo
    setAddError(fileError);
    if (accepted.length === 0) return;

    const added = accepted.map((file) => {
      const token = `${FILE_TOKEN_PREFIX}${crypto.randomUUID()}`;
      onFileAdded?.(token, file);
      return { token, preview: URL.createObjectURL(file), isFile: true };
    });
    setEntries((current) => [...current, ...added]);
  }

  function remove(token) {
    const entry = entries.find((item) => item.token === token);
    if (!entry) return;
    if (entry.isFile) {
      URL.revokeObjectURL(entry.preview);
      onFileRemoved?.(token);
    }
    setEntries((current) => current.filter((item) => item.token !== token));
    setBroken((current) => current.filter((item) => item !== token));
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
        {entries.length < MAX_IMAGES ? (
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
        {entries.map((entry, index) => (
          <div key={entry.token} className={`${tile} relative overflow-hidden rounded-lg bg-photo`}>
            <input type="hidden" name="images" value={entry.token} />
            {broken.includes(entry.token) ? (
              <div className="flex size-full flex-col items-center justify-center gap-1 text-destructive">
                <ImageOff className="size-6 lg:size-5" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[11px] font-medium">Não abriu</span>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- links de qualquer domínio
              <img
                src={entry.preview}
                alt={`Foto ${index + 1}`}
                referrerPolicy="no-referrer"
                onError={() => setBroken((current) => [...current, entry.token])}
                className="size-full object-cover"
              />
            )}
            <button
              type="button"
              onClick={() => remove(entry.token)}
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
