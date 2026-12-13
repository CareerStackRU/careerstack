import { NextResponse } from "next/server";
import { getCurrentUser, getProfile, twofaGate } from "@/lib/auth";

/** Tells the client whether this signed-in user still owes a 2FA code. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ signedIn: false });
  }
  const profile = await getProfile(user.id);
  const gate = await twofaGate(user.id);
  return NextResponse.json({
    signedIn: true,
    enabled: !!profile?.twofa_enabled,
    required: gate === "verify",
  });
}
