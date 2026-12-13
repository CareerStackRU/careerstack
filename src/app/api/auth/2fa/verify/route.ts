import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { TWOFA_COOKIE, signTwofaPass } from "@/lib/auth";

/**
 * Verifies an email sign-in code. Single use, 10-minute life, locked
 * after 5 wrong attempts. On success the challenge is consumed and a
 * signed step-up cookie is set; for purpose "enable" this is also the
 * moment 2FA turns on, so an account can never be "protected" by an
 * email address its owner never proved they control.
 */
export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "not_signed_in" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  const purpose = body?.purpose === "enable" ? "enable" : "login";
  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: "invalid_code" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: challenge } = await admin
    .from("twofa_challenges")
    .select("id, code_hash, expires_at, attempts")
    .eq("user_id", user.id)
    .eq("purpose", purpose)
    .is("consumed_at", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (!challenge) {
    return NextResponse.json({ error: "invalid_code" }, { status: 400 });
  }
  if (new Date(challenge.expires_at as string).getTime() < Date.now()) {
    return NextResponse.json({ error: "code_expired" }, { status: 400 });
  }
  if ((challenge.attempts as number) >= 5) {
    return NextResponse.json({ error: "code_locked" }, { status: 429 });
  }

  const candidate = createHash("sha256")
    .update(`${user.id}:${code}`)
    .digest("hex");
  const a = Buffer.from(candidate);
  const b = Buffer.from(challenge.code_hash as string);
  const match = a.length === b.length && timingSafeEqual(a, b);

  if (!match) {
    await admin
      .from("twofa_challenges")
      .update({ attempts: (challenge.attempts as number) + 1 })
      .eq("id", challenge.id);
    return NextResponse.json({ error: "invalid_code" }, { status: 400 });
  }

  await admin
    .from("twofa_challenges")
    .update({ consumed_at: new Date().toISOString() })
    .eq("id", challenge.id);

  if (purpose === "enable") {
    await admin
      .from("profiles")
      .update({ twofa_enabled: true, twofa_passed_at: new Date().toISOString() })
      .eq("id", user.id);
  } else {
    await admin
      .from("profiles")
      .update({ twofa_passed_at: new Date().toISOString() })
      .eq("id", user.id);
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(TWOFA_COOKIE, signTwofaPass(user.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 12 * 60 * 60,
  });
  return response;
}
