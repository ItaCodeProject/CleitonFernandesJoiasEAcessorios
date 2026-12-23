"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { adminNav, getSubPage, isActive } from "./nav";

const itemBase =
  "flex h-11 items-center gap-3 rounded-lg px-3.5 text-[0.9375rem] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring";

export function AdminNav({ onNavigate }) {
  const pathname = usePathname();
  // Nova peça e Editar peça destacam "Estoque" no menu.
  const current = getSubPage(pathname)?.backHref ?? pathname;

  return (
    <nav aria-label="Menu do painel">
      <ul className="flex flex-col gap-1.5">
        {adminNav.map(({ label, href, icon: Icon }) => {
          const active = isActive(current, href);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  itemBase,
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
