"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import { SubmitButton } from "./submit-button";

export function OAuthButton() {
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  async function handleGoogleLogin() {
    setIsLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[var(--color-ink)] px-4 py-3 text-sm font-semibold text-[var(--color-paper)] transition hover:bg-[var(--color-ink-strong)] disabled:opacity-70"
      >
        {isLoading ? (
          "Conectando..."
        ) : (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
            </svg>
            Entrar com o Google
          </>
        )}
      </button>

      <div className="relative flex items-center py-4">
        <div className="flex-grow border-t border-[var(--color-line)]"></div>
        <span className="flex-shrink-0 px-4 text-xs font-semibold uppercase text-[var(--color-muted)]">
          Ou continue com
        </span>
        <div className="flex-grow border-t border-[var(--color-line)]"></div>
      </div>
    </div>
  );
}
