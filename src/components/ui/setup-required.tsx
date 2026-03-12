import Link from "next/link";

export function SetupRequired() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <div className="rounded-[32px] border border-[var(--color-line)] bg-surface p-8 shadow-[0_24px_80px_rgba(7,30,54,0.08)]">
        <p className="text-sm font-semibold uppercase tracking-[0.26em] text-[var(--color-accent)]">
          ConfigurAo necessaria
        </p>
        <h1 className="mt-3 font-display text-4xl text-[var(--color-ink)]">
          Conecte o projeto ao Supabase para liberar o acesso.
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
          Adicione <code>NEXT_PUBLIC_SUPABASE_URL</code>{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
          no arquivo <code>.env.local</code>, execute o schema SQL reinicie o
          servidor.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/auth"
            className="rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white"
          >
            Ir para o acesso
          </Link>
          <a
            href="https://supabase.com/docs/guides/getting-started/quickstarts/nextjs"
            className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)]"
            target="_blank"
            rel="noreferrer"
          >
            Guia oficial do Supabase
          </a>
        </div>
      </div>
    </div>
  );
}
