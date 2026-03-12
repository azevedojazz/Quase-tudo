import Link from "next/link";
import {
  ArrowRight,
  CircleCheckBig,
  Smartphone,
  Store,
  TrendingDown,
} from "lucide-react";

import { LogoMark } from "@/components/ui/logo-mark";

const highlights = [
  {
    title: "Simples e direto",
    description:
      "Apenas o essencial: cadastros, entradas, saídas e alertas de estoque.",
    icon: CircleCheckBig,
  },
  {
    title: "Feito para o celular",
    description: "Telas curtas toques rápidos para quem vive no celular.",
    icon: Smartphone,
  },
  {
    title: "Foco em quem vende rápido",
    description: "Otimizado para revenda, consignado e moda.",
    icon: Store,
  },
];

export default function HomePage() {
  return (
    <main className="page-shell min-h-screen px-5 pb-16 pt-6 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <LogoMark />
          <div className="flex flex-wrap gap-3">
            <a
              className="rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)]"
              href="/auth"
            >
              Acessar Sistema
            </a>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="rounded-[40px] border border-[var(--color-line)] bg-surface p-8 shadow-[var(--shadow-shell)] sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-[var(--color-accent)]">
              Feito para revendedoras do Brasil
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] text-[var(--color-ink)] sm:text-6xl">
              Controle de estoque rápido pelo celular.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
              Esqueça sistemas complexos. Registre entradas, saídas e produtos em
              falta de forma simples e direta.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(236,94,42,0.26)] hover:bg-[var(--color-accent-strong)] transition-colors"
              >
                Começar agora
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#mvp"
                className="rounded-full border border-[var(--color-line)] bg-surface/50 px-6 py-3 text-sm font-semibold text-[var(--color-ink)] hover:bg-surface transition-colors"
              >
                Ver o escopo enxuto
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[32px] bg-[var(--color-ink)] p-6 text-[var(--color-paper)] shadow-[0_24px_70px_rgba(7,30,54,0.22)]">
              <p className="text-sm uppercase tracking-[0.22em] text-[var(--color-paper)]/70">
                Métrica de Performance
              </p>
              <p className="mt-4 font-display text-5xl">30s</p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-paper)]/80">
                para registrar uma venda e conferir o estoque.
              </p>
            </div>
            <div className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.08)]">
              <div className="flex items-center gap-3 text-[var(--color-accent)]">
                <TrendingDown className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                  Proposta de valor
                </p>
              </div>
              <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
                Sem burocracia ou menus infinitos. Saiba o que você tem, o que
                vendeu o que está acabando.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-[28px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_18px_60px_rgba(7,30,54,0.06)]"
              >
                <span className="inline-flex rounded-2xl bg-[var(--color-soft)] p-3 text-[var(--color-accent)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-3xl text-[var(--color-ink)]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </section>

        <section
          id="mvp"
          className="grid gap-6 rounded-[36px] border border-[var(--color-line)] bg-surface/90 p-8 shadow-[0_22px_70px_rgba(7,30,54,0.08)] lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Escopo implementado
            </p>
            <h2 className="mt-3 font-display text-4xl text-[var(--color-ink)]">
              Pronto pra uso.
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
              Foco no que importa: catálogo, movimentações rápidas, painel visual
              e alertas de estoque baixo.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Login por email com magic link",
              "Onboarding com empresa única",
              "Cadastro de produto com foto",
              "Entrada, saída e ajuste de estoque",
              "Histórico filtrável por data e produto",
              "Painel com itens, alertas e movimentações do dia",
              "PWA instalável e página offline",
              "Eventos de ativação inteligente",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] bg-[var(--color-soft)] px-4 py-4 text-sm font-medium text-[var(--color-ink)]"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
