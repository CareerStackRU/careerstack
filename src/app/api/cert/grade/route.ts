import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  CERT_STEPS,
  FOUNDATIONS_SLUG,
  isStepUnlocked,
} from "@/lib/cert";
import {
  fetchStepProgress,
  markCertCompleted,
  markCertStarted,
} from "@/lib/cert-server";
import { getAssessment } from "@/data/foundations-content";
import { FOUNDATIONS_KEY } from "@/data/foundations-key";

/**
 * Grades a quiz or final attempt on the server. The answer key lives
 * in a server-only module and is never part of the page payload: the
 * client sends chosen option indexes, the server grades, records the
 * attempt, updates the step (passing is sticky, best score kept), and
 * only then returns per-question results with explanations.
 *
 * Gates enforced here: the assessment must be unlocked for this
 * student, and a failed final cannot be retaken for 48 hours
 * (certification plan rule: the wait pushes the student back into
 * the lessons instead of into guess and check).
 */
const FINAL_RETAKE_MS = 48 * 60 * 60 * 1000;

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
  const assessmentKey = body?.assessmentKey;
  const answers = body?.answers;
  if (
    certSlug !== FOUNDATIONS_SLUG ||
    typeof assessmentKey !== "string" ||
    !Array.isArray(answers)
  ) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const assessment = getAssessment(assessmentKey);
  const step = CERT_STEPS.find((s) => s.key === assessmentKey);
  if (!assessment || !step || step.kind === "video") {
    return NextResponse.json({ error: "unknown_assessment" }, { status: 400 });
  }
  if (
    answers.length !== assessment.questions.length ||
    answers.some(
      (a) => a !== null && (!Number.isInteger(a) || a < 0 || a > 3),
    )
  ) {
    return NextResponse.json({ error: "bad_answers" }, { status: 400 });
  }

  const progress = await fetchStepProgress(supabase, user.id, certSlug);
  if (!isStepUnlocked(step, progress)) {
    return NextResponse.json({ error: "locked" }, { status: 403 });
  }

  if (assessmentKey === "final") {
    const { data: lastFail } = await supabase
      .from("assessment_attempts")
      .select("created_at")
      .eq("user_id", user.id)
      .eq("cert_slug", certSlug)
      .eq("assessment_key", "final")
      .eq("passed", false)
      .order("created_at", { ascending: false })
      .limit(1);
    const last = lastFail?.[0]?.created_at
      ? new Date(lastFail[0].created_at).getTime()
      : 0;
    if (last && Date.now() - last < FINAL_RETAKE_MS) {
      return NextResponse.json(
        {
          error: "cooldown",
          retryAt: new Date(last + FINAL_RETAKE_MS).toISOString(),
        },
        { status: 429 },
      );
    }
  }

  let correct = 0;
  const results = assessment.questions.map((q, i) => {
    const key = FOUNDATIONS_KEY[q.id];
    const chosen = answers[i] as number | null;
    const isCorrect = chosen === key.answer;
    if (isCorrect) correct += 1;
    return {
      questionId: q.id,
      chosen,
      correctIndex: key.answer,
      correct: isCorrect,
      explanation: key.explanation,
    };
  });
  const total = assessment.questions.length;
  const percent = Math.round((correct / total) * 100);
  const passed = percent >= assessment.passPercent;

  const { error: attemptError } = await supabase
    .from("assessment_attempts")
    .insert({
      user_id: user.id,
      cert_slug: certSlug,
      assessment_key: assessmentKey,
      score: correct,
      total,
      passed,
      answers,
    });
  if (attemptError) {
    console.error("attempt insert failed:", attemptError);
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  const existing = progress.get(assessmentKey);
  const { error: stepError } = await supabase.from("cert_steps").upsert(
    {
      user_id: user.id,
      cert_slug: certSlug,
      step_key: assessmentKey,
      status: passed || existing?.status === "passed" ? "passed" : "completed",
      best_score: Math.max(existing?.bestScore ?? 0, percent),
      attempts: (existing?.attempts ?? 0) + 1,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,cert_slug,step_key" },
  );
  if (stepError) {
    console.error("cert step upsert failed:", stepError);
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  await markCertStarted(supabase, user.id, certSlug);
  if (assessmentKey === "final" && passed) {
    await markCertCompleted(supabase, user.id, certSlug);
  }

  return NextResponse.json({
    ok: true,
    score: correct,
    total,
    percent,
    passed,
    passPercent: assessment.passPercent,
    results,
  });
}
