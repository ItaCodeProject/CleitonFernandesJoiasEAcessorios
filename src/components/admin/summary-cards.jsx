import { cn } from "@/lib/utils";

const tones = {
  light: {
    card: "border border-brand-sand bg-card lg:border-[0.2px] lg:border-brand-ochre lg:shadow-[0_0_4px_0.2px_var(--color-brand-ochre)]",
    label: "text-charcoal-mid",
    value: "",
  },
  warn: {
    card: "bg-warn-soft",
    label: "text-charcoal-mid",
    value: "text-warn-strong",
  },
  dark: {
    card: "bg-brand-charcoal",
    label: "text-silver",
    value: "text-brand-yellow",
  },
};

/** Cartões de indicadores. `cards`: [{ label, value, tone }] */
export function SummaryCards({ cards }) {
  return (
    <dl className='grid grid-cols-2 gap-2 bg-background p-4 lg:gap-4 lg:p-0 xl:grid-cols-4'>
      {cards.map(
        ({
          label,
          value,
          tone = "light",
        }) => (
          <div
            key={label}
            className={cn(
              "flex min-w-0 flex-col justify-between gap-1.5 rounded-xl p-3 lg:rounded-[14px] lg:p-[18px]",
              tones[tone].card
            )}>
            <dt
              className={cn(
                "text-xs font-medium lg:text-[13px]",
                tones[tone].label
              )}>
              {label}
            </dt>
            <dd
              className={cn(
                "font-outfit text-xl font-bold whitespace-nowrap lg:font-sans lg:text-[28px] lg:leading-tight",
                tones[tone].value
              )}>
              {value}
            </dd>
          </div>
        )
      )}
    </dl>
  );
}
