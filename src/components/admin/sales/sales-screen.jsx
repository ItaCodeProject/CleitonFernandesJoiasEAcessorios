"use client";

import { useLayoutEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ListFilters } from "@/components/admin/list-filters";
import { Notice } from "@/components/admin/notice";
import { useSalesStore } from "@/components/admin/sales-store";
import { StockEmpty, StockEmptyLink } from "@/components/admin/stock/stock-empty";
import { StockPagination } from "@/components/admin/stock/stock-pagination";
import { SummaryCards } from "@/components/admin/summary-cards";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { formatNumber } from "@/lib/admin/format";
import { SALE_STATUS_LIST } from "@/lib/admin/sales-constants";
import { countByStatus, filterSales, parseSalesQuery } from "@/lib/admin/sales-query";
import { paginateProducts } from "@/lib/admin/stock-query";
import { SaleDetails } from "./sale-details";
import { SaleEditForm } from "./sale-edit-form";
import { SalesList } from "./sales-list";
import { SalesLoadError } from "./sales-load-error";
import { SalesTable } from "./sales-table";

const filterOptions = [
  { value: "all", label: "Todas" },
  ...SALE_STATUS_LIST.map(({ key, plural }) => ({ value: key, label: plural })),
];

const closedModal = { open: false, mode: "details", id: null };

/** Tela de vendas: totais, filtros, lista e modais. */
export function SalesScreen() {
  const { sales, notice, clearNotice, loadError } = useSalesStore();
  const query = parseSalesQuery(useSearchParams());

  // Modal aberto (detalhes ou edição) e venda selecionada.
  const [modal, setModal] = useState(closedModal);

  // Fecha o modal ao sair da tela.
  useLayoutEffect(() => () => setModal(closedModal), []);

  if (loadError) {
    return (
      <>
        <Notice notice={notice} onClose={clearNotice} />
        <SalesLoadError code={loadError.code} />
      </>
    );
  }

  const { items, total, page, totalPages } = paginateProducts(filterSales(sales, query), query.page);
  const counts = countByStatus(sales);
  const sale = sales.find((item) => item.id === modal.id);
  const openModal = (mode, id) => setModal({ open: true, mode, id });
  const closeModal = () => setModal((current) => ({ ...current, open: false }));

  return (
    <>
      <Notice notice={notice} onClose={clearNotice} />

      <SummaryCards
        cards={[
          { label: "Vendas registradas", value: formatNumber(sales.length) },
          { label: "Pendentes", value: formatNumber(counts.pendente), tone: "warn" },
          { label: "Pagas", value: formatNumber(counts.pago) },
          { label: "Entregues", value: formatNumber(counts.entregue), tone: "dark" },
        ]}
      />

      <ListFilters
        options={filterOptions}
        allLabel="Todas as vendas"
        filterLabel="Filtrar vendas por situação"
        searchLabel="Buscar vendas por cliente, pedido ou peça"
        placeholder="Buscar por cliente, pedido ou peça"
      />

      {total === 0 ? (
        <div className="flex-1 bg-card p-4 lg:flex-none lg:bg-transparent lg:p-0">
          <StockEmpty
            title="Nenhuma venda encontrada"
            description={
              query.q || query.filter
                ? "Nenhuma venda combina com o filtro ou a busca atual."
                : "Os pedidos feitos na loja aparecem aqui."
            }
          >
            {query.q || query.filter ? (
              <StockEmptyLink href="/admin/sales" scroll={false}>Limpar filtros</StockEmptyLink>
            ) : null}
          </StockEmpty>
        </div>
      ) : (
        <div className="flex flex-1 flex-col bg-card lg:flex-none lg:gap-4 lg:bg-transparent">
          <p className="sr-only" aria-live="polite">
            {total === 1 ? "1 venda encontrada" : `${total} vendas encontradas`}
          </p>
          <SalesTable sales={items} onOpen={openModal} />
          <SalesList sales={items} onOpen={openModal} />
          <StockPagination basePath="/admin/sales" query={query} page={page} totalPages={totalPages} />
        </div>
      )}

      {/* Na edição, clicar fora não fecha o modal. */}
      <Dialog
        open={modal.open}
        onOpenChange={(open) => (open ? null : closeModal())}
        disablePointerDismissal={modal.mode === "edit"}
      >
        <DialogContent>
          {!sale ? null : modal.mode === "edit" ? (
            <SaleEditForm key={sale.id} sale={sale} onSaved={closeModal} />
          ) : (
            <SaleDetails sale={sale} onEdit={() => openModal("edit", sale.id)} />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
