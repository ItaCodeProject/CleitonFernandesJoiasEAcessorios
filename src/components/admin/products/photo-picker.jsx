"use client";

import { Camera, ImageIcon, X } from "lucide-react";

const MAX_PHOTOS = 5;

// Miniatura: 100px no celular; menor no cartão lateral do desktop para caberem 3 por linha.
const tile = "size-[100px] shrink-0 lg:size-[66px] xl:size-[88px]";

/**
 * Fotos da peça: botão "Adicionar" + miniaturas. `photos` é uma lista de URLs.
 * As fotos ficam no navegador (URL blob:), junto com a peça em memória.
 * TODO(supabase): enviar para o Supabase Storage e guardar as URLs públicas.
 */
export function PhotoPicker({ photos, onChange }) {
  function handleChange(event) {
    const files = Array.from(event.target.files ?? []);
    const novas = files.map((file) => URL.createObjectURL(file));
    onChange([...photos, ...novas].slice(0, MAX_PHOTOS));
    event.target.value = ""; // permite escolher a mesma foto de novo
  }

  function remove(index) {
    onChange(photos.filter((_, i) => i !== index));
  }

  const vazias = Math.max(0, 2 - photos.length);

  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 text-sm font-semibold">Fotos da peça</legend>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {photos.length < MAX_PHOTOS ? (
          <label className={`${tile} flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-brand-ochre bg-background text-xs font-medium transition-colors focus-within:ring-2 focus-within:ring-ring hover:bg-muted`}>
            <Camera className="size-[26px] lg:size-5" strokeWidth={1.5} aria-hidden="true" />
            Adicionar
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleChange}
              className="sr-only"
            />
          </label>
        ) : null}

        {photos.map((url, index) => (
          <div key={url} className={`${tile} relative overflow-hidden rounded-lg bg-photo`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- prévia local (blob:) */}
            <img src={url} alt={`Foto ${index + 1}`} className="size-full object-cover" />
            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`Remover foto ${index + 1}`}
              className="absolute top-1 right-1 inline-flex size-7 items-center justify-center rounded-full bg-brand-charcoal/80 text-white outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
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
      <p className="text-xs text-muted-foreground">Até {MAX_PHOTOS} fotos. A primeira aparece no estoque.</p>
    </fieldset>
  );
}
