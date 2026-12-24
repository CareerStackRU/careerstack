import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { StepProgress } from "./cert";

/**
 * Server-side reads/writes for per-step certification progress.
 * Everything goes through the student's own RLS-bound client: the
 * cert_steps and assessment_attempts policies only ever let a student
 * touch their own rows, so no service-role access is needed here.
 */

export type CertStepRow = {
  step_key: string;
  status: "completed" | "passed";
  best_score: number | null;
  attempts: number;
};

export async function fetchStepProgress(
  supabase: SupabaseClient,
  userId: string,
  certSlug: string,
): Promise<Map<string, StepProgress>> {
  const { data } = await supabase
    .from("cert_steps")
    .select("step_key, status, best_score, attempts")
    .eq("user_id", userId)
    .eq("cert_slug", certSlug);
  const map = new Map<string, StepProgress>();
  for (const row of (data as CertStepRow[]) ?? []) {
    map.set(row.step_key, {
      status: row.status,
      bestScore: row.best_score,
      attempts: row.attempts,
    });
  }
  return map;
}

/** Make sure the cert shows as "started" on the student's portfolio. */
export async function markCertStarted(
  supabase: SupabaseClient,
  userId: string,
  certSlug: string,
): Promise<void> {
  await supabase.from("progress").upsert(
    {
      user_id: userId,
      item_type: "certification",
      item_slug: certSlug,
      status: "started",
    },
    { onConflict: "user_id,item_slug", ignoreDuplicates: true },
  );
}

export async function markCertCompleted(
  supabase: SupabaseClient,
  userId: string,
  certSlug: string,
): Promise<void> {
  await supabase.from("progress").upsert(
    {
      user_id: userId,
      item_type: "certification",
      item_slug: certSlug,
      status: "completed",
      completed_at: new Date().toISOString(),
    },
    { onConflict: "user_id,item_slug" },
  );
}
