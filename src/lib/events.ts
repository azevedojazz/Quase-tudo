import type { SupabaseClient } from "@supabase/supabase-js";

import type { Json } from "@/lib/supabase/types";

export async function trackActivationEvent(
  supabase: SupabaseClient,
  {
    userId,
    organizationId,
    eventName,
    metadata,
  }: {
    userId: string;
    organizationId?: string | null;
    eventName: string;
    metadata?: Json;
  },
) {
  await supabase.from("activation_events").insert({
    user_id: userId,
    organization_id: organizationId ?? null,
    event_name: eventName,
    metadata: metadata ?? {},
  });
}

export async function ensureEventOnce(
  supabase: SupabaseClient,
  {
    userId,
    organizationId,
    eventName,
    metadata,
  }: {
    userId: string;
    organizationId?: string | null;
    eventName: string;
    metadata?: Json;
  },
) {
  const { count } = await supabase
    .from("activation_events")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("event_name", eventName);

  if (!count) {
    await trackActivationEvent(supabase, {
      userId,
      organizationId,
      eventName,
      metadata,
    });
  }
}

export async function recordDashboardSession(
  supabase: SupabaseClient,
  {
    userId,
    organizationId,
  }: {
    userId: string;
    organizationId?: string | null;
  },
) {
  const { count } = await supabase
    .from("activation_events")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("event_name", "dashboard_session");

  await trackActivationEvent(supabase, {
    userId,
    organizationId,
    eventName: "dashboard_session",
  });

  if (count === 1) {
    await trackActivationEvent(supabase, {
      userId,
      organizationId,
      eventName: "second_session_return",
    });
  }
}
