"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const links = [
  { href: "/", label: "Início" },
  { href: "/catalog", label: "Catálogo" },
];

/** Menu do celular (botão ☰ da página inicial). */
export function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Abrir menu"
        className="inline-flex size-11 items-center justify-center rounded-lg text-off-white outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
      >
        <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
      </SheetTrigger>
      <SheetContent closeLabel="Fechar menu" className="px-5 pt-16">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Menu principal">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex h-12 items-center rounded-lg px-3 text-base font-medium outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
