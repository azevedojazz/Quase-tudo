"use client";

import { useEffect, useState } from "react";

export function HeaderAuthLink() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <span className="rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white">
        Entrar no sistema
      </span>
    );
  }

  return (
    <a
      className="rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white"
      href="/auth"
    >
      Entrar no sistema
    </a>
  );
}
