import {
  ChartColumn,
  Gem,
  Package,
  ShoppingBag,
  User,
} from "lucide-react";

/** Itens do menu do painel. */
export const adminNav = [
  {
    label: "Estoque",
    href: "/admin/stock",
    icon: Package,
    searchLabel: "Buscar peças",
  },
  {
    label: "Vendas",
    href: "/admin/sales",
    icon: ShoppingBag,
    searchLabel: "Buscar vendas",
  },
  {
    label: "Relatórios",
    href: "/admin/reports",
    icon: ChartColumn,
  },
];

export function isActive(pathname, href) {
  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
}

/** Páginas internas, com botão de voltar no mobile. */
const subPages = [
  {
    match: /^\/admin\/products\/new$/,
    title: "Nova peça",
    backHref: "/admin/stock",
  },
  {
    match:
      /^\/admin\/products\/[^/]+\/edit$/,
    title: "Editar peça",
    backHref: "/admin/stock",
  },
];

export function getSubPage(pathname) {
  return subPages.find((page) =>
    page.match.test(pathname)
  );
}

/** Título da página atual. */
export function getPageTitle(pathname) {
  const subPage = getSubPage(pathname);
  if (subPage) return subPage.title;
  const item = adminNav.find((i) =>
    isActive(pathname, i.href)
  );
  return item ? item.label : "Painel";
}

/** Texto da busca da página atual. */
export function getSearchLabel(pathname) {
  return adminNav.find((i) =>
    isActive(pathname, i.href)
  )?.searchLabel;
}
