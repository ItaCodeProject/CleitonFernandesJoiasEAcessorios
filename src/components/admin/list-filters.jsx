"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LoaderCircle, SearchIcon } from "lucide-react";

import { useAdminSearch } from "@/components/admin/admin-search";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { buildStockSearch } from "@/lib/admin/stock-url";
import { cn } from "@/lib/utils";

const SEARCH_DEBOUNCE_MS = 300;

/** Busca e filtros das listas de estoque e vendas. O estado fica na URL (?q=&filter=). */
export function ListFilters({ options, allLabel, filterLabel, searchLabel, placeholder }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { open, setOpen } = useAdminSearch();
  const [pending, startTransition] = useTransition();

  const urlQuery = searchParams.get("q") ?? "";
  const filter = searchParams.get("filter") ?? "all";
  const searchTimer = useRef(null);

  const [term, setTerm] = useState(urlQuery);
  const [pushedTerm, setPushedTerm] = useState(urlQuery);

  // Atualiza o campo quando a busca muda na URL.
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    if (urlQuery !== pushedTerm) {
      setPushedTerm(urlQuery);
      setTerm(urlQuery);
    }
  }

  function navigate(updates) {
    // Lê os filtros atuais da URL.
    const params = new URLSearchParams(window.location.search);
    const current = { q: params.get("q") ?? "", filter: params.get("filter") ?? "all" };
    startTransition(() => {
      router.replace(`${pathname}${buildStockSearch(current, updates)}`, { scroll: false });
    });
  }

  // Aplica o filtro junto com o texto da busca.
  function changeFilter(value) {
    clearTimeout(searchTimer.current);
    setPushedTerm(term.trim());
    navigate({ q: term.trim(), filter: value });
  }

  // Busca com debounce.
  useEffect(() => {
    const value = term.trim();
    if (value === pushedTerm) return;
    searchTimer.current = setTimeout(() => {
      setPushedTerm(value);
      navigate({ q: value });
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(searchTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term]);

  const searchField = (autoFocus, onFocus) => (
    <div role="search" className="relative">
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        autoFocus={autoFocus}
        onFocus={onFocus}
        maxLength={100}
        value={term}
        onValueChange={setTerm}
        placeholder={placeholder}
        aria-label={searchLabel}
        className="pr-9 pl-9"
      />
      {pending ? (
        <LoaderCircle
          className="absolute top-1/2 right-3 size-4 -translate-y-1/2 animate-spin text-muted-foreground motion-reduce:animate-none"
          aria-label="Carregando"
        />
      ) : null}
    </div>
  );

  return (
    <>
      {/* Mobile */}
      <div className="bg-card lg:hidden">
        {open || urlQuery ? <div className="px-4 pt-3">{searchField(open, () => setOpen(true))}</div> : null}
        <div
          role="group"
          aria-label={filterLabel}
          className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {options.map((option) => {
            const active = option.value === filter;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => changeFilter(option.value)}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-3.5 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-brand-charcoal bg-brand-charcoal text-brand-yellow"
                    : "border-brand-sand bg-white text-brand-charcoal hover:bg-off-white"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden items-center gap-3 lg:flex">
        <div className="max-w-sm flex-1">{searchField(false)}</div>
        <div className="w-52">
          <NativeSelect
            aria-label={filterLabel}
            value={filter}
            onChange={(event) => changeFilter(event.target.value)}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value === "all" ? allLabel : option.label}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>
    </>
  );
}
