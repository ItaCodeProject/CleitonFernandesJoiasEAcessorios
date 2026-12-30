// Esqueleto exibido enquanto os dados do estoque carregam.
function Bar({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-brand-ochre/25 motion-reduce:animate-none ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true" aria-label="Carregando estoque">
      <div className="hidden items-end justify-between lg:flex">
        <Bar className="h-12 w-40" />
        <div className="flex gap-3">
          <Bar className="h-11 w-44" />
          <Bar className="h-11 w-32" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 bg-background p-4 lg:mt-6 lg:grid-cols-4 lg:gap-4 lg:p-0">
        {[0, 1, 2, 3].map((i) => (
          <Bar key={i} className={`h-22 lg:h-28 ${i === 3 ? "hidden lg:block" : ""}`} />
        ))}
      </div>
      <div className="flex flex-col gap-4 bg-card p-4 lg:mt-6 lg:rounded-2xl lg:p-6">
        {[0, 1, 2, 3, 4].map((i) => (
          <Bar key={i} className="h-16" />
        ))}
      </div>
    </div>
  );
}
