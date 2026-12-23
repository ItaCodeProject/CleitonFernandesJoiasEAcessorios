import { cn } from "@/lib/utils";

/** Cartão das seções do relatório. */
export function ReportCard({ title, description, className, children }) {
  return (
    <section className={cn("flex min-w-0 flex-col gap-4 rounded-[14px] border border-brand-ochre/60 bg-background p-4 lg:bg-card lg:p-5", className)}>
      <div>
        <h2 className="font-heading text-lg font-semibold">{title}</h2>
        {description ? <p className="text-[13px] text-charcoal-mid">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function EmptyNote({ children }) {
  return <p className="py-6 text-center text-sm text-charcoal-mid">{children}</p>;
}

/** Gráfico de barras horizontais. `rows`: [{ key, label, value, detail }] */
export function BarList({ rows, unit }) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="flex flex-col gap-3.5">
      {rows.map((row) => (
        <li key={row.key}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0">
              <span className="font-medium wrap-anywhere">{row.label}</span>{" "}
              <span className="text-xs whitespace-nowrap text-charcoal-mid">{row.detail}</span>
            </span>
            <span className="font-semibold whitespace-nowrap tabular-nums">
              {row.value} {unit}
            </span>
          </div>
          <div aria-hidden="true" className="mt-1.5 h-2.5 rounded-r bg-brand-ochre/20">
            <div className="h-full rounded-r bg-ring" style={{ width: `${(row.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Gráfico de colunas ao longo do tempo. `points`: [{ key, label, title, value, text }] */
export function ColumnChart({ points, formatTick }) {
  const max = niceMax(Math.max(...points.map((point) => point.value)));
  const ticks = [max, max / 2, 0];
  // Mostra só alguns rótulos quando há muitas colunas.
  const labelStep = Math.ceil(points.length / 5);

  return (
    <div className="flex gap-2">
      <div aria-hidden="true" className="flex h-44 flex-col justify-between text-right text-[11px] leading-none text-charcoal-mid tabular-nums">
        {ticks.map((tick) => (
          <span key={tick}>{formatTick(tick)}</span>
        ))}
      </div>

      <div className="min-w-0 flex-1 py-[5px]">
        <div className="relative h-[166px]">
          <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between">
            {ticks.map((tick) => (
              <div key={tick} className="h-px bg-brand-ochre/40" />
            ))}
          </div>
          <ul className="relative flex h-full">
            {points.map((point, index) => (
              <li
                key={point.key}
                tabIndex={0}
                className="group relative flex h-full flex-1 items-end justify-center rounded-sm outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="sr-only">
                  {point.title}: {point.text}
                </span>
                <div
                  aria-hidden="true"
                  className="w-[70%] max-w-6 rounded-t bg-ring"
                  style={{ height: `${(point.value / max) * 100}%` }}
                />
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-lg bg-brand-charcoal px-2.5 py-1.5 text-xs whitespace-nowrap text-brand-linen shadow-lg group-hover:block group-focus-visible:block",
                    index < points.length / 3 ? "left-0" : index >= (points.length * 2) / 3 ? "right-0" : "left-1/2 -translate-x-1/2"
                  )}
                >
                  <p className="font-semibold">{point.title}</p>
                  <p>{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="mt-2 flex text-[11px] text-charcoal-mid tabular-nums">
          {points.map((point, index) => (
            <span key={point.key} className="flex w-0 flex-1 justify-center whitespace-nowrap">
              {(points.length - 1 - index) % labelStep === 0 ? point.label : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Arredonda o valor máximo do eixo. */
function niceMax(value) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 4, 6, 8, 10].find((step) => step * power >= value) * power;
}
