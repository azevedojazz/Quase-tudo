"use client";

import { useActionState } from "react";

import { requestOtpAction } from "@/lib/actions/auth";
import { INITIAL_ACTION_state } from "@/lib/types";
import { SubmitButton } from "@/components/forms/submit-button";
import { FormstateMessage } from "@/components/ui/form-state-message";

export function AuthForm() {
  const [state, formAction] = useActionState(
    requestOtpAction,
    INITIAL_ACTION_state,
  );

  return (
    <form action={formAction} className="space-y-4">
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Seu e-mail
        </span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="voce@negocio.com"
          className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none transition focus:border-[var(--color-accent)]"
          required
        />
      </label>
      <FormstateMessage state={state} />
      <SubmitButton className="w-full" loadingText="Enviando...">
        Receber link de acesso
      </SubmitButton>
    </form>
  );
}
