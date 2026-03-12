import { ArrowUpRight } from "lucide-react";

export function MetricCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: string | number;
  helper: string;
}) {
  return (
    <div className="rounded-[28px] border border-[var(--color-line)] bg-surface p-5 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--color-muted)]">{label}</p>
        <span className="rounded-full bg-[var(--color-soft)] p-2 text-[var(--color-accent)]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-4 font-display text-4xl text-[var(--color-ink)]">
        {value}
      </p>
      <p className="mt-2 text-sm text-[var(--color-muted)]">{helper}</p>
    </div>
  );
}
