"use client";

import { useFormStatus } from "react-dom";

import { cn } from "@/lib/utils";

export function SubmitButton({
  children,
  className,
  loadingText = "Salvando...",
}: {
  children: React.ReactNode;
  className?: string;
  loadingText?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full bg-[var(--color-ink)] px-5 text-sm font-semibold text-[var(--color-paper)] transition hover:translate-y-[-1px] hover:bg-[var(--color-ink-strong)] disabled:cursor-not-allowed disabled:opacity-70",
        className,
      )}
      disabled={pending}
    >
      {pending ? loadingText : children}
    </button>
  );
}
