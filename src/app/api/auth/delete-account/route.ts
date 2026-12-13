import { NextResponse } from "next/server";
import { getCurrentUser, getProfile, twofaGate } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Deletes the signed-in user's account and, by cascade, their
 * profile, progress, and challenges. If 2FA is on, the step-up must
 * be current, so a borrowed unlocked laptop cannot delete an account.
 */
export async function POST() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "not_signed_in" }, { status: 401 });
  }
  const profile = await getProfile(user.id);
  if (profile?.twofa_enabled && (await twofaGate(user.id)) !== "pass") {
    return NextResponse.json({ error: "2fa_required" }, { status: 403 });
  }
  const admin = createAdminClient();
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) {
    return NextResponse.json({ error: "delete_failed" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
