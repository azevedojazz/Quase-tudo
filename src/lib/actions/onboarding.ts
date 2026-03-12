"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireUser } from "@/lib/auth";
import { trackActivationEvent } from "@/lib/events";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/types";
import type { ActionState } from "@/lib/types";
import { getValidationActionState, onboardingSchema } from "@/lib/validators";

export async function completeOnboardingAction(
  _previousstate: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Configure o Supabase antes de criar conta da empresa.",
    };
  }

  const session = await requireUser();
  if (!session.configured || !session.user) {
    return {
      status: "error",
      message: "Sesso Invlida.",
    };
  }

  const parsed = onboardingSchema.safeParse({
    ownerName: formData.get("ownerName"),
    businessName: formData.get("businessName"),
  });

  if (!parsed.success) {
    return getValidationActionState(parsed.error);
  }

  const supabase = await createClient();
  const rpcArgs: Database["public"]["Functions"]["bootstrap_organization"]["Args"] =
    {
      business_name: parsed.data.businessName,
      owner_name: parsed.data.ownerName,
    };
  const { data, error } = await supabase.rpc(
    "bootstrap_organization",
    rpcArgs as never,
  );

  if (error || !data) {
    return {
      status: "error",
      message: error?.message ?? "No foi possvel criar sua empresa.",
    };
  }

  await trackActivationEvent(supabase, {
    userId: session.user.id,
    organizationId: data,
    eventName: "organization_created",
    metadata: {
      businessName: parsed.data.businessName,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/products");
  redirect("/dashboard");
}
