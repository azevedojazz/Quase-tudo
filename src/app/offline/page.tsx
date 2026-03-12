import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
      <section className="w-full max-w-2xl rounded-[36px] border border-[var(--color-line)] bg-surface p-8 shadow-[var(--shadow-shell)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          Sem conexo
        </p>
        <h1 className="mt-4 font-display text-5xl text-[var(--color-ink)]">
          A casca do app est disponvel, mas o estoque precisa da internet.
        </h1>
        <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
          O PWA mantem interface carregada para voc voltar rapido, mas os
          cadastros as movimentaes s so gravados quando conexo com o Supabase
          volta.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white"
        >
          Tentar novamente
        </Link>
      </section>
    </main>
  );
}
