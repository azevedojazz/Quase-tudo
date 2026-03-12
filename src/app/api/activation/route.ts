import { NextResponse } from "next/server";
import { z } from "zod";

import { getSessionContext } from "@/lib/auth";
import { recordDashboardSession } from "@/lib/events";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

const payloadSchema = z.object({
  event: z.literal("dashboard_session"),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const body = await request.json();
  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const session = await getSessionContext();
  if (!session.user || !session.organization) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const supabase = await createClient();
  await recordDashboardSession(supabase, {
    userId: session.user.id,
    organizationId: session.organization.id,
  });

  return NextResponse.json({ ok: true });
}
