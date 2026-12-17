"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { adminNav, isActive } from "./nav";

const itemBase =
  "flex h-11 items-center gap-3 rounded-lg px-3.5 text-[0.9375rem] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring";

export function AdminNav({ onNavigate }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Menu do painel">
      <ul className="flex flex-col gap-1.5">
        {adminNav.map(({ label, href, icon: Icon, disabled }) => {
          if (disabled) {
            return (
              <li key={href}>
                <span
                  aria-disabled="true"
                  className={cn(itemBase, "cursor-not-allowed text-sidebar-foreground/40")}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {label}
                  <span className="ml-auto text-xs">Em breve</span>
                </span>
              </li>
            );
          }

          const active = isActive(pathname, href);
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
