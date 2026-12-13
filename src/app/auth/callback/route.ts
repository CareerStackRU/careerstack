import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Lands email links: account confirmation and password reset. The
 * code is exchanged for a session cookie here, on our own origin,
 * then the student is sent onward (portfolio by default, or the
 * `next` path the email link carried, internal paths only).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next");
  const next =
    nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/portfolio";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }
  return NextResponse.redirect(`${origin}/login?error=link`);
}
