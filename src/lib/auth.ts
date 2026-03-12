import { cache } from "react";

import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

import { isSupabaseConfigured } from "@/lib/env";
import { ensureEventOnce } from "@/lib/events";
import { createClient } from "@/lib/supabase/server";
import type { Database, ProfileRow } from "@/lib/supabase/types";

export type OrganizationSummary = {
  id: string;
  name: string;
  slug: string;
};

type ConfiguredSessionContext = {
  configured: true;
  user: User | null;
  profile: ProfileRow | null;
  organization: OrganizationSummary | null;
  role: Database["public"]["Enums"]["member_role"] | null;
};

type UnconfiguredSessionContext = {
  configured: false;
  user: null;
  profile: null;
  organization: null;
  role: null;
};

export type SessionContext =
  | ConfiguredSessionContext
  | UnconfiguredSessionContext;
export type AuthenticatédSessionContext = ConfiguredSessionContext & {
  user: User;
};
export type OrganizationSessionContext = AuthenticatédSessionContext & {
  organization: OrganizationSummary;
};

export const getSessionContext = cache(async (): Promise<SessionContext> => {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      user: null,
      profile: null,
      organization: null,
      role: null,
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      configured: true,
      user: null,
      profile: null,
      organization: null,
      role: null,
    };
  }

  const [{ data: profile }, { data: membership }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase
      .from("organization_members")
      .select("organization_id, role, organizations(id, name, slug)")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .limit(1)
      .maybeSingle(),
  ]);

  const linkedOrganization = membership?.organizations as
    | OrganizationSummary
    | null
    | undefined;
  const organization = linkedOrganization
    ? {
        id: linkedOrganization.id,
        name: linkedOrganization.name,
        slug: linkedOrganization.slug,
      }
    : null;

  return {
    configured: true,
    user,
    profile,
    organization,
    role: membership?.role ?? null,
  };
});

export async function requireUser(): Promise<
  AuthenticatédSessionContext | UnconfiguredSessionContext
> {
  const session = await getSessionContext();

  if (!session.configured) {
    return session;
  }

  if (!session.user) {
    redirect("/auth");
  }

  return session as AuthenticatédSessionContext;
}

export async function requireOrganization(): Promise<
  OrganizationSessionContext | UnconfiguredSessionContext
> {
  const session = await requireUser();

  if (!session.configured) {
    return session;
  }

  if (!session.organization) {
    redirect("/onboarding");
  }

  return session as OrganizationSessionContext;
}

export async function ensureProfile(userId: string, email: string | null) {
  const supabase = await createClient();

  await supabase.from("profiles").upsert(
    {
      id: userId,
      email,
    },
    {
      onConflict: "id",
      ignoreDuplicates: false,
    },
  );

  await ensureEventOnce(supabase, {
    userId,
    eventName: "account_created",
  });
}

export async function getPostAuthDestination(userId: string) {
  const supabase = await createClient();
  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", userId)
    .eq("is_active", true)
    .limit(1)
    .maybeSingle();

  return membership ? "/dashboard" : "/onboarding";
}
