import { formatPrice } from "@/lib/admin/format";
import { getStockStatus } from "@/lib/admin/stock-constants";
import { EditLink } from "./edit-link";
import { PartThumb } from "./part-thumb";

const th = "px-3 py-3 text-left text-sm font-bold text-light-gray";

/** Tabela do desktop (a partir de lg). */
export function StockTable({ items }) {
  return (
    <div className="hidden overflow-x-auto rounded-[14px] border border-brand-ochre bg-card shadow-[2px_2px_5px_0.6px_var(--color-brand-ochre)] lg:block">
      <table className="w-full min-w-[42rem] border-collapse">
        <caption className="sr-only">Peças cadastradas e quantidade em estoque</caption>
        <thead className="bg-brand-ochre">
          <tr>
            <th scope="col" className="w-[4.5rem] py-3 pr-3 pl-5">
              <span className="sr-only">Foto</span>
            </th>
            <th scope="col" className={th}>Peça</th>
            <th scope="col" className={th}>Código</th>
            <th scope="col" className={`${th} hidden xl:table-cell`}>Categoria</th>
            <th scope="col" className={th}>Preço</th>
            <th scope="col" className={th}>Estoque</th>
            <th scope="col" className={th}>Situação</th>
            <th scope="col" className="w-16 py-3 pr-5 pl-3">
              <span className="sr-only">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y-[1.5px] divide-brand-ochre text-sm">
          {items.map((item) => {
            const status = getStockStatus(item.quantity);
            return (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 pl-5">
                  <PartThumb photo={item.photos?.[0]} className="size-10 rounded-lg" iconClassName="size-[18px]" />
                </td>
                <td className="px-3 py-2.5 font-medium">{item.name}</td>
                <td className="px-3 py-2.5 whitespace-nowrap">{item.code}</td>
                <td className="hidden px-3 py-2.5 xl:table-cell">{item.category}</td>
                <td className="px-3 py-2.5 whitespace-nowrap tabular-nums">
                  {formatPrice(item.price)}
                </td>
                <td className="px-3 py-2.5 whitespace-nowrap tabular-nums">{item.quantity} un.</td>
                <td className="px-3 py-2.5">
                  <span
                    className={`inline-block rounded-lg px-2.5 py-[5px] text-xs font-semibold whitespace-nowrap ${status.className}`}
                  >
                    {status.label}
                  </span>
                </td>
                <td className="py-2.5 pr-4 pl-3">
                  <EditLink item={item} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
