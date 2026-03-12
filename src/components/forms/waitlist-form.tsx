"use client";

import { useActionState } from "react";

import { joinWaitlistAction } from "@/lib/actions/waitlist";
import { INITIAL_ACTION_state } from "@/lib/types";
import { SubmitButton } from "@/components/forms/submit-button";
import { FormstateMessage } from "@/components/ui/form-state-message";

export function WaitlistForm() {
  const [state, formAction] = useActionState(
    joinWaitlistAction,
    INITIAL_ACTION_state,
  );

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 sm:col-span-1">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Seu nome
        </span>
        <input
          name="fullName"
          placeholder="Ex.: Carla Ribeiro"
          className="h-12 w-full rounded-2xl border border-white/50 bg-surface/80 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          required
        />
      </label>
      <label className="space-y-2 sm:col-span-1">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Nome do negócio
        </span>
        <input
          name="businessName"
          placeholder="Ex.: Closet da Carla"
          className="h-12 w-full rounded-2xl border border-white/50 bg-surface/80 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          required
        />
      </label>
      <label className="space-y-2 sm:col-span-1">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Email
        </span>
        <input
          type="email"
          name="email"
          placeholder="voce@negocio.com"
          className="h-12 w-full rounded-2xl border border-white/50 bg-surface/80 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          required
        />
      </label>
      <label className="space-y-2 sm:col-span-1">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          WhatsApp
        </span>
        <input
          name="whatsapp"
          placeholder="(71) 99999-9999"
          className="h-12 w-full rounded-2xl border border-white/50 bg-surface/80 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </label>
      <label className="space-y-2 sm:col-span-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Seu nicho
        </span>
        <input
          name="niche"
          placeholder="Ex.: sacoleira, consignado, moda feminina"
          className="h-12 w-full rounded-2xl border border-white/50 bg-surface/80 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </label>
      <div className="sm:col-span-2">
        <FormstateMessage state={state} />
      </div>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
        <SubmitButton loadingText="Entrando...">Quero começar</SubmitButton>
        <p className="text-sm text-[var(--color-muted)]">
          Sem cartão. Sem ERP pesado. Primeiro foco: sacoleiras.
        </p>
      </div>
    </form>
  );
}
