import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { createClient } from "./supabase/server";

/**
 * Server-side auth helpers. The 2FA step-up works like this: after a
 * password sign-in, a user with twofa_enabled must also prove mailbox
 * control with a one-time email code. Passing sets a signed, httpOnly
 * cookie (HMAC with a server-only secret) carrying the user id and an
 * expiry 12 hours out. Tampering with it fails the signature check.
 * The database also records twofa_passed_at for audit.
 */

export const TWOFA_COOKIE = "cs-2fa";
const TWOFA_TTL_MS = 12 * 60 * 60 * 1000;

function secret(): string {
  const s = process.env.CS_AUTH_SECRET ?? "";
  if (s.length < 16) {
    throw new Error("CS_AUTH_SECRET is missing or too short on the server.");
  }
  return s;
}

export function signTwofaPass(userId: string): string {
  const exp = Date.now() + TWOFA_TTL_MS;
  const payload = `${userId}.${exp}`;
  const sig = createHmac("sha256", secret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyTwofaPass(value: string | undefined, userId: string): boolean {
  if (!value) return false;
  const parts = value.split(".");
  if (parts.length !== 3) return false;
  const [uid, expRaw, sig] = parts;
  if (uid !== userId) return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = createHmac("sha256", secret())
    .update(`${uid}.${expRaw}`)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  school: string;
  major: string;
  grad_year: string;
  phone: string;
  twofa_enabled: boolean;
  notification_prefs: {
    newProjects: boolean;
    reminders: boolean;
    weeklySummary: boolean;
  };
  public_portfolio: boolean;
};

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select(
      "id, email, full_name, school, major, grad_year, phone, twofa_enabled, notification_prefs, public_portfolio",
    )
    .eq("id", userId)
    .single();
  return (data as Profile) ?? null;
}

/**
 * "pass" when the user may use account pages: either 2FA is off for
 * them, or they hold a valid step-up cookie. "verify" when a code is
 * still owed.
 */
export async function twofaGate(userId: string): Promise<"pass" | "verify"> {
  const profile = await getProfile(userId);
  if (!profile?.twofa_enabled) return "pass";
  const cookieStore = await cookies();
  return verifyTwofaPass(cookieStore.get(TWOFA_COOKIE)?.value, userId)
    ? "pass"
    : "verify";
}
