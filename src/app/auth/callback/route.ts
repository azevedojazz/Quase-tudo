import { NextResponse } from "next/server";

import { ensureProfile, getPostAuthDestination } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(
      new URL("/auth/error?reason=missing-code", requestUrl.origin),
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      new URL(
        `/auth/error?reason=${encodeURIComponent(error.message)}`,
        requestUrl.origin,
      ),
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(
      new URL("/auth/error?reason=missing-user", requestUrl.origin),
    );
  }

  await ensureProfile(user.id, user.email ?? null);
  const destination = await getPostAuthDestination(user.id);

  return NextResponse.redirect(new URL(destination, requestUrl.origin));
}
