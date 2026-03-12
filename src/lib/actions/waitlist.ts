"use server";

import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";
import { getValidationActionState, waitlistSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/env";

export async function joinWaitlistAction(
  _previousstate: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Configure o Supabase para salvar lista de espera.",
    };
  }

  const parsed = waitlistSchema.safeParse({
    fullName: formData.get("fullName"),
    businessName: formData.get("businessName"),
    email: formData.get("email"),
    whatsapp: formData.get("whatsapp"),
    niche: formData.get("niche"),
  });

  if (!parsed.success) {
    return getValidationActionState(parsed.error);
  }

  const supabase = await createClient();
  const { error } = await supabase.from("waitlist_entries").insert({
    full_name: parsed.data.fullName,
    business_name: parsed.data.businessName,
    email: parsed.data.email,
    whatsapp: parsed.data.whatsapp ?? null,
    niche: parsed.data.niche ?? null,
  });

  if (error?.code === "23505") {
    return {
      status: "success",
      message: "você já estava na lista. Mantive seu cadastro ativo.",
    };
  }

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  return {
    status: "success",
    message:
      "Cadastro recebido. Vou usar essa fila para priorizar os primeiros acessos liberados.",
  };
}
