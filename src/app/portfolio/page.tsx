import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PortfolioView from "@/components/PortfolioView";
import PortfolioLive, {
  type CertProgressMap,
  type ProgressRow,
} from "@/components/PortfolioLive";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { getProfile, twofaGate } from "@/lib/auth";
import { getCertContent } from "@/data/cert-content";
import { buildCertSteps, isStepDone, type StepProgress } from "@/lib/cert";

export const metadata: Metadata = {
  title: "My Portfolio",
  description:
    "Your CareerStack portfolio, projects, certifications, and the resume bullets you earn.",
};

/**
 * My Portfolio. Live mode: a signed-in student sees the real thing,
 * rendered on the server from their own rows (RLS enforces that in
 * the database too). A student who owes a 2FA code is sent to the
 * verify step first. Signed out (or setup mode): the locked view
 * with the guest preview, exactly as before.
 */
export default function PortfolioPage() {
  return (
    <Suspense fallback={<PortfolioView />}>
      <PortfolioContent />
    </Suspense>
  );
}

async function PortfolioContent() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      if ((await twofaGate(user.id)) === "verify") {
        redirect("/verify-2fa");
      }
      const profile = await getProfile(user.id);
      if (profile) {
        const { data: progress } = await supabase
          .from("progress")
          .select("item_type, item_slug, status")
          .eq("user_id", user.id)
          .order("started_at", { ascending: false });
        const rows = (progress as ProgressRow[]) ?? [];

        // Per-cert step counts, so an in-progress certification shows
        // how far along it actually is. "Done" means exactly what the
        // cert pathway means (lib/cert isStepDone): a video watched,
        // a quiz or the final passed. One query for every cert, then
        // grouped by slug.
        const certProgress: CertProgressMap = {};
        const certSlugs = rows
          .filter((r) => r.item_type === "certification" && r.status === "started")
          .map((r) => r.item_slug);
        if (certSlugs.length > 0) {
          const { data: stepRows } = await supabase
            .from("cert_steps")
            .select("cert_slug, step_key, status, best_score, attempts")
            .eq("user_id", user.id)
            .in("cert_slug", certSlugs);
          const bySlug = new Map<string, Map<string, StepProgress>>();
          for (const s of stepRows ?? []) {
            let m = bySlug.get(s.cert_slug);
            if (!m) {
              m = new Map();
              bySlug.set(s.cert_slug, m);
            }
            m.set(s.step_key, {
              status: s.status,
              bestScore: s.best_score,
              attempts: s.attempts,
            });
          }
          for (const slug of certSlugs) {
            const content = getCertContent(slug);
            if (!content) continue;
            const steps = buildCertSteps(content.lessons);
            const done = steps.filter((step) =>
              isStepDone(step, bySlug.get(slug) ?? new Map()),
            ).length;
            certProgress[slug] = { done, total: steps.length };
          }
        }

        return (
          <PortfolioLive
            profile={profile}
            progress={rows}
            certProgress={certProgress}
          />
        );
      }
    }
  }
  return <PortfolioView />;
}
