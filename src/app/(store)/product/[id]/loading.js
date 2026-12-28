import { StoreHeader } from "@/components/store/store-header";

export default function Loading() {
  return (
    <div className="flex min-h-dvh flex-col bg-brand-sand">
      <StoreHeader title="Detalhes da peça" backHref="/catalog" />
      <main role="status" aria-label="Carregando peça" className="flex-1 animate-pulse lg:px-16 lg:pt-20">
        <div className="lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,550px)] lg:justify-between lg:gap-12">
          <div className="aspect-square bg-photo lg:rounded-[2.5rem]" />
          <div className="flex flex-col gap-3 px-4 pt-5 lg:p-0">
            <div className="h-6 w-40 rounded bg-brand-linen" />
            <div className="h-9 w-3/4 rounded bg-brand-linen" />
            <div className="h-7 w-32 rounded bg-brand-linen" />
            <div className="h-24 rounded bg-brand-linen" />
          </div>
        </div>
      </main>
    </div>
  );
}
