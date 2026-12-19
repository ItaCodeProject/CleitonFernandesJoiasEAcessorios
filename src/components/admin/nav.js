import { ChartColumn, Gem, Package, User } from "lucide-react";

/**
 * Itens do menu do painel (mesma ordem do Figma).
 * `disabled: true` mostra o item como "Em breve".
 */
export const adminNav = [
  { label: "Estoque", href: "/admin/stock", icon: Package, searchable: true },
  { label: "Peças", href: "/admin/products", icon: Gem },
  { label: "Relatórios", href: "/admin/reports", icon: ChartColumn },
  { label: "Usuários", href: "/admin/users", icon: User },
];

export function isActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Páginas internas (fora do menu). No mobile mostram seta de voltar no lugar do menu. */
const subPages = [
  { match: /^\/admin\/products\/new$/, title: "Nova peça", backHref: "/admin/stock" },
  { match: /^\/admin\/products\/[^/]+\/edit$/, title: "Editar peça", backHref: "/admin/stock" },
];

export function getSubPage(pathname) {
  return subPages.find((page) => page.match.test(pathname));
}

/** Título da página atual, usado no topo da versão mobile. */
export function getPageTitle(pathname) {
  const subPage = getSubPage(pathname);
  if (subPage) return subPage.title;
  const item = adminNav.find(
    (i) => !i.disabled && isActive(pathname, i.href)
  );
  return item ? item.label : "Painel";
}

/** A página atual tem busca (mostra a lupa no topo mobile)? */
export function isSearchable(pathname) {
  return adminNav.some((i) => i.searchable && !i.disabled && isActive(pathname, i.href));
}
