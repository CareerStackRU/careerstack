import { createHash, randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendTwofaCode } from "@/lib/mail";

/**
 * Sends a 6-digit email sign-in code. Hard limits, per the security
 * audit: one code per minute, at most 5 per hour per account, codes
 * expire in 10 minutes, and only the SHA-256 hash is ever stored.
 * Issuing a new code kills every older unconsumed one.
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
  const purpose = body?.purpose === "enable" ? "enable" : "login";

  const admin = createAdminClient();
  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .select("email, twofa_enabled")
    .eq("id", user.id)
    .single();
  if (profileError) {
    console.error("2fa/send profile lookup failed:", profileError);
  }

  if (!profile?.email) {
    return NextResponse.json({ error: "no_profile" }, { status: 400 });
  }
  if (purpose === "login" && !profile.twofa_enabled) {
    return NextResponse.json({ error: "not_enabled" }, { status: 400 });
  }

  const now = Date.now();
  const hourAgo = new Date(now - 60 * 60 * 1000).toISOString();
  const { data: recent } = await admin
    .from("twofa_challenges")
    .select("created_at")
    .eq("user_id", user.id)
    .gte("created_at", hourAgo)
    .order("created_at", { ascending: false });

  if (recent && recent.length >= 5) {
    return NextResponse.json({ error: "too_many_codes" }, { status: 429 });
  }
  const latest = recent?.[0]?.created_at
    ? new Date(recent[0].created_at).getTime()
    : 0;
  if (now - latest < 60 * 1000) {
    return NextResponse.json({ error: "cooldown" }, { status: 429 });
  }

  // Kill any older unconsumed codes for this purpose.
  await admin
    .from("twofa_challenges")
    .update({ consumed_at: new Date().toISOString() })
    .eq("user_id", user.id)
    .eq("purpose", purpose)
    .is("consumed_at", null);

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const codeHash = createHash("sha256")
    .update(`${user.id}:${code}`)
    .digest("hex");

  const { error: insertError } = await admin.from("twofa_challenges").insert({
    user_id: user.id,
    purpose,
    code_hash: codeHash,
    expires_at: new Date(now + 10 * 60 * 1000).toISOString(),
  });
  if (insertError) {
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }

  try {
    await sendTwofaCode(profile.email as string, code);
  } catch {
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
