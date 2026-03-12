import Link from "next/link";

import { LogoMark } from "@/components/ui/logo-mark";

export default function AuthErrorPage() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
      <section className="w-full max-w-2xl rounded-[36px] border border-[var(--color-line)] bg-surface p-8 text-center shadow-[var(--shadow-shell)] sm:p-10">
        <div className="flex justify-center">
          <LogoMark compact />
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          Falha no acesso
        </p>
        <h1 className="mt-4 font-display text-5xl text-[var(--color-ink)]">
          O link expirou ou no foi validado.
        </h1>
        <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
          Solicite um novo email de acesso abra o link mais recente enviado pelo
          Supabase.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/auth"
            className="rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white"
          >
            Pedir novo link
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)]"
          >
            Voltar para home
          </Link>
        </div>
      </section>
    </main>
  );
}
