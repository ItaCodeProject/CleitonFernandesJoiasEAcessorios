"use client";

const thumbClassName =
  "pointer-events-none absolute inset-0 w-full appearance-none bg-transparent outline-none [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-brand-yellow [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-yellow focus-visible:[&::-moz-range-thumb]:ring-2 focus-visible:[&::-moz-range-thumb]:ring-ring focus-visible:[&::-webkit-slider-thumb]:ring-2 focus-visible:[&::-webkit-slider-thumb]:ring-ring";

const inputClassName =
  "h-9 w-full min-w-0 [appearance:textfield] rounded-lg border border-brand-ochre/40 bg-brand-linen px-2 text-sm shadow-[0_0_6px_rgb(167_131_91/0.5)] outline-none placeholder:text-charcoal-mid focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-inner-spin-button]:appearance-none";

/** Mostra o valor em reais com duas casas: 50 -> "50,00". */
function formatCurrency(value) {
  if (value === "") return "";
  const number = Number(value);
  if (!Number.isFinite(number)) return "";
  return `R$ ${number.toLocaleString(
    "pt-BR",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
}

/** Máscara de dinheiro: os dígitos digitados viram centavos. */
function maskCurrencyInput(rawValue) {
  const digits = rawValue.replace(/\D/g, "");
  if (!digits) return "";
  return (Number(digits) / 100).toFixed(2);
}

/** Faixa de preço: dois controles deslizantes e os campos Mínimo e Máximo. */
export function PriceRange({
  bounds,
  minPrice,
  maxPrice,
  onChange,
}) {
  const clamp = (value) =>
    Math.min(
      Math.max(value, bounds.min),
      bounds.max
    );
  const low =
    minPrice === ""
      ? bounds.min
      : clamp(Number(minPrice));
  const high =
    maxPrice === ""
      ? bounds.max
      : clamp(Number(maxPrice));

  return (
    <div>
      <div className='relative mx-1 h-6'>
        <div className='absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-brand-yellow' />
        <input
          type='range'
          aria-label='Preço mínimo'
          min={bounds.min}
          max={bounds.max}
          value={low}
          onChange={(event) =>
            onChange({
              minPrice: String(
                Math.min(
                  Number(event.target.value),
                  high
                )
              ),
            })
          }
          // Com os dois controles no fim da faixa, o mínimo precisa ficar por cima.
          className={`${thumbClassName} ${low >= bounds.max ? "z-10" : ""}`}
        />
        <input
          type='range'
          aria-label='Preço máximo'
          min={bounds.min}
          max={bounds.max}
          value={high}
          onChange={(event) =>
            onChange({
              maxPrice: String(
                Math.max(
                  Number(event.target.value),
                  low
                )
              ),
            })
          }
          className={thumbClassName}
        />
      </div>
      <div className='mt-2 grid grid-cols-2 gap-2.5'>
        <input
          type='text'
          inputMode='decimal'
          autoComplete='off'
          aria-label='Preço mínimo em reais'
          placeholder='Min:'
          value={formatCurrency(minPrice)}
          onFocus={(event) =>
            event.target.select()
          }
          onChange={(event) =>
            onChange({
              minPrice: maskCurrencyInput(
                event.target.value
              ),
            })
          }
          className={inputClassName}
        />
        <input
          type='text'
          inputMode='decimal'
          autoComplete='off'
          aria-label='Preço máximo em reais'
          placeholder='Max:'
          value={formatCurrency(maxPrice)}
          onFocus={(event) =>
            event.target.select()
          }
          onChange={(event) =>
            onChange({
              maxPrice: maskCurrencyInput(
                event.target.value
              ),
            })
          }
          className={inputClassName}
        />
      </div>
    </div>
  );
}
