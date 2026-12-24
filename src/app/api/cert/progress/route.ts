import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { buildCertSteps, isStepUnlocked } from "@/lib/cert";
import { fetchStepProgress, markCertStarted } from "@/lib/cert-server";
import { getCertContent } from "@/data/cert-content";

/**
 * Marks a video step complete for the signed-in student. The gate is
 * enforced here, not just in the UI: a video can only be completed
 * when its block is unlocked (Block 1 always; later blocks need the
 * previous quiz passed). Quiz and final steps are never completed
 * through this route, only by passing in the grading route.
 */
export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "not_signed_in" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const certSlug = body?.certSlug;
  const stepKey = body?.stepKey;
  const content =
    typeof certSlug === "string" ? getCertContent(certSlug) : undefined;
  if (!content || typeof stepKey !== "string") {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const certSteps = buildCertSteps(content.lessons);
  const step = certSteps.find((s) => s.key === stepKey);
  if (!step || step.kind !== "video") {
    return NextResponse.json({ error: "not_a_video_step" }, { status: 400 });
  }

  const progress = await fetchStepProgress(supabase, user.id, certSlug);
  if (!isStepUnlocked(certSteps, step, progress)) {
    return NextResponse.json({ error: "locked" }, { status: 403 });
  }

  const { error } = await supabase.from("cert_steps").upsert(
    {
      user_id: user.id,
      cert_slug: certSlug,
      step_key: stepKey,
      status: "completed",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,cert_slug,step_key" },
  );
  if (error) {
    console.error("cert progress upsert failed:", error);
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  await markCertStarted(supabase, user.id, certSlug);
  return NextResponse.json({ ok: true });
}
