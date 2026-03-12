"use server";

import { redirect } from "next/navigation";

import { getPostAuthDestination } from "@/lib/auth";
import { getBaseUrl, isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";
import { authRequestSchema, getValidationActionState } from "@/lib/validators";

export async function requestOtpAction(
  _previousstate: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Configure o Supabase antes de enviar links de acesso.",
    };
  }

  const parsed = authRequestSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return getValidationActionState(parsed.error);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      shouldCreateUser: true,
      emailRedirectTo: `${getBaseUrl()}/auth/callback`,
      data: {
        locale: "pt-BR",
      },
    },
  });

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  return {
    status: "success",
    message:
      "Link enviado. Abra seu email no mesmo dispositivo para concluir o acesso.",
  };
}

export async function signOutAction() {
  if (!isSupabaseConfigured()) {
    redirect("/");
  }

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/auth");
}

export async function getAuthRedirectForUser(userId: string) {
  return getPostAuthDestination(userId);
}
