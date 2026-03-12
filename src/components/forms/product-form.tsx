"use client";

import { useActionState } from "react";

import {
  createProductAction,
  updateProductAction,
} from "@/lib/actions/products";
import type { ProductRow } from "@/lib/supabase/types";
import { INITIAL_ACTION_state } from "@/lib/types";
import { SubmitButton } from "@/components/forms/submit-button";
import { FormstateMessage } from "@/components/ui/form-state-message";

type ProductFormProps =
  | {
      mode: "create";
      product?: never;
      categories: string[];
    }
  | {
      mode: "update";
      product: ProductRow;
      categories: string[];
    };

export function ProductForm(props: ProductFormProps) {
  const action =
    props.mode === "create" ? createProductAction : updateProductAction;
  const [state, formAction] = useActionState(action, INITIAL_ACTION_state);

  return (
    <form action={formAction} className="space-y-5">
      {props.mode === "update" ? (
        <input type="hidden" name="productId" value={props.product.id} />
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Nome do produto
          </span>
          <input
            name="name"
            defaultValue={props.mode === "update" ? props.product.name : ""}
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="Vestido midi terracota"
            required
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            SKU
          </span>
          <input
            name="sku"
            defaultValue={
              props.mode === "update" ? (props.product.sku ?? "") : ""
            }
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="VST-2201"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Categoria
          </span>
          <input
            name="category"
            list="category-suggestions"
            defaultValue={
              props.mode === "update" ? (props.product.category ?? "") : ""
            }
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="Vestidos"
          />
          <datalist id="category-suggestions">
            {props.categories.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Unidade
          </span>
          <input
            name="unitLabel"
            defaultValue={
              props.mode === "update" ? props.product.unit_label : ""
            }
            onFocus={(e) => {
              if (e.target.value === "un") e.target.value = "";
            }}
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="un"
          />
          <span className="text-xs text-[var(--color-muted)]">
            Ex: un, kg, cx, par. Padrão: un
          </span>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Estoque mínimo
          </span>
          <input
            type="number"
            min="0"
            name="minStock"
            defaultValue={
              props.mode === "update" ? props.product.min_stock : ""
            }
            className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="3"
            required
          />
        </label>
        {props.mode === "create" ? (
          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-[var(--color-ink)]">
              Estoque inicial
            </span>
            <input
              type="number"
              min="0"
              name="initialStock"
              defaultValue=""
              className="h-12 w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 text-sm outline-none focus:border-[var(--color-accent)]"
              placeholder="0"
              required
            />
          </label>
        ) : null}
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">
            Foto do produto
          </span>
          <input
            type="file"
            name="photo"
            accept="image/*"
            className="block w-full rounded-2xl border border-[var(--color-line)] bg-surface px-4 py-3 text-sm text-[var(--color-muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--color-soft)] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[var(--color-ink)]"
          />
        </label>
      </div>
      {props.mode === "update" ? (
        <label className="flex items-center gap-3 rounded-2xl bg-[var(--color-soft)] px-4 py-3 text-sm text-[var(--color-ink)]">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={props.product.is_active}
            className="h-4 w-4"
          />
          Produto ativo para uso no sistema
        </label>
      ) : null}
      <FormstateMessage state={state} />
      <SubmitButton>
        {props.mode === "create" ? "Salvar produto" : "Atualizar produto"}
      </SubmitButton>
    </form>
  );
}
