"use client";

import { useActionState, useState } from "react";

import { createMovementAction } from "@/lib/actions/movements";
import type { MovementType } from "@/lib/inventory";
import { INITIAL_ACTION_state } from "@/lib/types";
import { SubmitButton } from "@/components/forms/submit-button";
import { FormstateMessage } from "@/components/ui/form-state-message";

export function MovementForm({
  productId,
  returnTo,
}: {
  productId: string;
  returnTo: string;
}) {
  const [movementType, setMovementType] = useState<MovementType>("in");
  const [state, formAction] = useActionState(
    createMovementAction,
    INITIAL_ACTION_state,
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-[28px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]"
    >
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="returnTo" value={returnTo} />
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
          Nova movimentação
        </p>
        <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
          Atualize o estoque sem sair do celular.
        </h2>
      </div>
      <label className="space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Tipo
        </span>
        <select
          name="type"
          value={movementType}
          onChange={(event) =>
            setMovementType(event.target.value as MovementType)
          }
          className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
        >
          <option value="in">Entrada</option>
          <option value="out">saída</option>
          <option value="adjustment">Ajuste</option>
        </select>
      </label>
      <label className="space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          {movementType === "adjustment" ? "Novo estoque" : "Quantidade"}
        </span>
        <input
          type="number"
          min="0"
          name="quantity"
          defaultValue={1}
          className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          required
        />
      </label>
      <label className="space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Observação
        </span>
        <textarea
          name="note"
          rows={3}
          placeholder="Ex.: venda no bazar de sexta"
          className="w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </label>
      <label className="space-y-2">
        <span className="text-sm font-semibold text-[var(--color-ink)]">
          Quando aconteceu
        </span>
        <input
          type="Datetime-local"
          name="occurredAt"
          className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </label>
      <FormstateMessage state={state} />
      <SubmitButton className="mt-4 w-full">Registrar movimentação</SubmitButton>
    </form>
  );
}
