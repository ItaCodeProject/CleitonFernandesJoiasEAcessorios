const steps = [
  {
    title: "Escolha as peças",
    text: "Navegue pelo catálogo e veja preço, foto e código de cada peça.",
  },
  {
    title: "Monte seu carrinho",
    text: "Adicione quantas peças quiser e confira o resumo.",
  },
  {
    title: "Finalize no WhatsApp",
    text: "O pedido chega pronto ao vendedor. O valor é combinado com o dono da loja.",
  },
];

export function HowToBuy() {
  return (
    <section aria-labelledby="como-comprar-titulo" className="bg-brand-yellow px-5 py-8 lg:px-[120px] lg:py-16">
      <h2 id="como-comprar-titulo" className="font-heading text-lg font-medium lg:text-3xl">
        Como comprar
      </h2>
      <ol className="mt-5 flex flex-col gap-5 lg:mt-10 lg:flex-row lg:gap-16">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-1 gap-3 lg:gap-4">
            <span
              aria-hidden="true"
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-charcoal text-xs font-medium text-brand-yellow lg:size-9 lg:text-sm"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-sm font-medium lg:text-base">{step.title}</h3>
              <p className="text-xs text-brand-charcoal/75 lg:text-[0.9375rem] lg:leading-relaxed">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
