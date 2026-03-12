"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Clock3, Package2, UserRoundCog } from "lucide-react";

import { signOutAction } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/logo-mark";

const navItems = [
  { href: "/dashboard", label: "Painel", icon: BarChart3 },
  { href: "/products", label: "Produtos", icon: Package2 },
  { href: "/movements", label: "Histórico", icon: Clock3 },
  { href: "/settings", label: "Meu Espaço", icon: UserRoundCog },
] as const;

export function AppNavigation({
  organizationName,
  userEmail,
}: {
  organizationName: string;
  userEmail: string;
}) {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-[var(--color-line)] bg-navbar lg:px-6 lg:py-8 lg:backdrop-blur">
        <LogoMark />
        <div className="mt-8 rounded-[28px] bg-surface p-5 shadow-[0_18px_60px_rgba(7,30,54,0.08)]">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
            Loja Ativa
          </p>
          <p className="mt-2 text-lg font-semibold text-[var(--color-ink)]">
            {organizationName}
          </p>
          <p className="text-sm text-[var(--color-muted)]">{userEmail}</p>
        </div>
        <nav className="mt-8 flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-paper)] shadow-[0_14px_34px_rgba(7,30,54,0.18)]"
                    : "text-[var(--color-ink)] hover:bg-surface",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <form action={signOutAction} className="mt-auto">
          <button
            type="submit"
            className="mt-6 w-fit rounded-full border border-[var(--color-line)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-surface"
          >
            Sair da conta
          </button>
        </form>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-navbar px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-w-[68px] flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs font-semibold transition",
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "text-[var(--color-muted)]",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
