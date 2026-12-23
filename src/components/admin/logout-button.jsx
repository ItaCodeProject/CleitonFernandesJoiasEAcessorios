"use client";

import { LogOut } from "lucide-react";

import { logout } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

export function LogoutButton({ className }) {
  return (
    <form action={logout}>
      <button
        type="submit"
        className={cn(
          "flex h-11 w-full items-center gap-3 rounded-lg px-3.5 text-[0.9375rem] font-medium text-sidebar-foreground/80 transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          className
        )}
      >
        <LogOut className="size-5" aria-hidden="true" />
        Sair
      </button>
    </form>
  );
}
