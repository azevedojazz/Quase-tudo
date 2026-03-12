import Link from "next/link";

export function LogoMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#ec5e2a,#f4a626)] text-lg font-black text-white shadow-[0_12px_24px_rgba(236,94,42,0.24)]">
        Q
      </span>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl text-[var(--color-ink)]">
            Quase Tudo
          </span>
          <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Estoque na mão
          </span>
        </span>
      ) : null}
    </Link>
  );
}
// rebuild
