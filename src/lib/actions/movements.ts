"use server";

import { revalidatePath } from "next/cache";

import { requireOrganization } from "@/lib/auth";
import { trackActivationEvent } from "@/lib/events";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/types";
import type { ActionState } from "@/lib/types";
import {
  getValidationActionState,
  createMovementSchema,
} from "@/lib/validators";

export async function createMovementAction(
  _previousstate: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Configure o Supabase antes de registrar movimentaes.",
    };
  }

  const session = await requireOrganization();
  if (!session.configured || !session.user || !session.organization) {
    return {
      status: "error",
      message: "Sesso Invlida.",
    };
  }

  const parsed = createMovementSchema.safeParse({
    productId: formData.get("productId"),
    type: formData.get("type"),
    quantity: formData.get("quantity"),
    note: formData.get("note"),
    occurredAt: formData.get("occurredAt"),
    returnTo: formData.get("returnTo"),
  });

  if (!parsed.success) {
    return getValidationActionState(parsed.error);
  }

  const supabase = await createClient();
  const movementArgs: Database["public"]["Functions"]["create_stock_movement"]["Args"] =
    {
      p_product_id: parsed.data.productId,
      p_type: parsed.data.type,
      p_quantity: parsed.data.quantity,
      p_note: parsed.data.note ?? null,
      p_occurred_at: parsed.data.occurredAt
        ? new Date(parsed.data.occurredAt).toISOString()
        : null,
    };
  const { error } = await supabase.rpc(
    "create_stock_movement",
    movementArgs as never,
  );

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  const { count } = await supabase
    .from("stock_movements")
    .select("id", { count: "exact", head: true })
    .eq("organization_id", session.organization.id);

  if (count === 1) {
    await trackActivationEvent(supabase, {
      userId: session.user.id,
      organizationId: session.organization.id,
      eventName: "first_movement_logged",
      metadata: {
        productId: parsed.data.productId,
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath(`/products/${parsed.data.productId}`);
  revalidatePath("/movements");

  return {
    status: "success",
    message: "movimentao registrada com sucesso.",
  };
}
