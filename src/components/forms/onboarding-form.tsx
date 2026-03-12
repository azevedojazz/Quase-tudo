"use client";

import { useActionState } from "react";

import { completeOnboardingAction } from "@/lib/actions/onboarding";
import { INITIAL_ACTION_state } from "@/lib/types";
import { SubmitButton } from "@/components/forms/submit-button";
import { FormstateMessage } from "@/components/ui/form-state-message";

export function OnboardingForm({
  email,
  defaultOwnerName,
}: {
  email: string;
  defaultOwnerName?: string | null;
}) {
  const [state, formAction] = useActionState(
    completeOnboardingAction,
    INITIAL_ACTION_state,
  );

  return (
    <form action={formAction} className="space-y-5">
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Seu nome
        </span>
        <input
          name="ownerName"
          defaultValue={defaultOwnerName ?? ""}
          className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          placeholder="Ex.: Carla Ribeiro"
          required
        />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Nome do negcio
        </span>
        <input
          name="businessName"
          className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          placeholder="Ex.: Closet da Carla"
          required
        />
      </label>
      <div className="rounded-2xl bg-[var(--color-soft)] p-4 text-sm text-[var(--color-muted)]">
        Conta conectada:{" "}
        <strong className="text-[var(--color-ink)]">{email}</strong>
      </div>
      <FormstateMessage state={state} />
      <SubmitButton className="w-full">Criar meu espaço</SubmitButton>
    </form>
  );
}
