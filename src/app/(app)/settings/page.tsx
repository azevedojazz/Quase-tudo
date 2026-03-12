import { Building2, Mail, MessageSquare, LogOut } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/ui/theme-toggle";

import { signOutAction } from "@/lib/actions/auth";
import { requireOrganization } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await requireOrganization();

  // Se não estiver 100% configurado, os middlewares já vão redirecionar
  // Mas por segurança de tipos (TypeScript), fazemos essa checagem:
  if (!session.configured || !session.user || !session.organization) {
    return null;
  }

  // Pegamos a primeira letra da empresa pra fazer um avatar de fallback
  const avatarLetter = session.organization.name?.charAt(0).toUpperCase() || "L";

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
          Configurações
        </p>
        <h1 className="mt-2 font-display text-5xl text-[var(--color-ink)]">
          Meu Espaço.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
          Gerencie as informações da sua empresa e acesse o nosso canal oficial 
          de suporte dedicado às revendedoras.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="flex flex-col gap-6 rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)] sm:p-8">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-[var(--color-soft)] text-2xl font-bold text-[var(--color-ink)]">
              {avatarLetter}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                Loja Ativa
              </p>
              <h2 className="mt-1 font-display text-2xl text-[var(--color-ink)]">
                {session.organization.name}
              </h2>
            </div>
          </div>

          <hr className="border-[var(--color-line)]" />

          <div className="space-y-4">
            <div className="flex items-center gap-4 rounded-2xl bg-[var(--color-soft)] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-[var(--color-accent)] shadow-sm">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase">
                  Identificador
                </p>
                <p className="text-sm font-medium text-[var(--color-ink)]">
                  {session.organization.slug}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-[var(--color-soft)] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-[var(--color-accent)] shadow-sm">
                <Mail className="h-5 w-5" />
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase">
                  E-mail de Acesso
                </p>
                <p className="truncate text-sm font-medium text-[var(--color-ink)]">
                  {session.user.email}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid content-between gap-6">
          <section className="rounded-[32px] bg-[var(--color-ink)] p-8 text-[var(--color-paper)] shadow-[0_24px_70px_rgba(7,30,54,0.22)]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-paper)]/20 text-[#25D366]">
                <MessageSquare className="h-5 w-5 fill-current" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-paper)]/70">
                Ajuda Online
              </p>
            </div>
            
            <h2 className="mt-5 font-display text-3xl">Suporte ao vivo.</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--color-paper)]/80">
              Dúvidas sobre como cadastrar produtos ou registrar vendas? Fale com
              nossa equipe no WhatsApp.
            </p>
            
            <Link
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(37,211,102,0.25)] hover:bg-[#1fae53] transition-colors"
            >
              Chamar no WhatsApp
            </Link>
          </section>

          <section className="space-y-6 rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)] sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)] mb-3">
                Aparência do aplicativo
              </p>
              <ThemeToggle />
            </div>

            <hr className="border-[var(--color-line)]" />

            <form action={signOutAction} className="flex">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-red-900/10 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-600 transition-colors hover:bg-red-500/20"
              >
                <LogOut className="h-4 w-4" />
                Encerrar Sessão
              </button>
            </form>
          </section>
        </div>
      </div>
    </section>
  );
}
