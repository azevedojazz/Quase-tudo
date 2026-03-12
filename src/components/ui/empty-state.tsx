import Link from "next/link";

export function EmptyState({
  title,
  description,
  ctaHref,
  ctaLabel,
}: {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="rounded-[28px] border border-dashed border-[var(--color-line)] bg-surface/70 p-8 text-left shadow-[0_18px_60px_rgba(7,30,54,0.06)]">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
        Catálogo enxuto
      </p>
      <h2 className="mt-3 font-display text-3xl text-[var(--color-ink)]">
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--color-muted)]">
        {description}
      </p>
      {ctaHref && ctaLabel ? (
        <Link
          href={ctaHref}
          className="mt-5 inline-flex rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white"
        >
          {ctaLabel}
        </Link>
      ) : null}
    </div>
  );
}
