import { ListFilters } from "@/components/admin/list-filters";

/** Busca e filtros do estoque. */
export function StockFilters({ categories }) {
  const options = [
    { value: "all", label: "Todas" },
    { value: "low", label: "Estoque baixo" },
    { value: "out", label: "Esgotadas" },
    ...categories.map((category) => ({ value: `cat:${category}`, label: category })),
  ];

  return (
    <ListFilters
      options={options}
      allLabel="Todas as peças"
      filterLabel="Filtrar peças"
      searchLabel="Buscar peças por nome ou código"
      placeholder="Buscar por nome ou código"
    />
  );
}
