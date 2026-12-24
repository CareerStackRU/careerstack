import Link from "next/link";
import { redirect } from "next/navigation";
import Button from "./Button";
import Card from "./Card";
import AssessmentPlayer from "./AssessmentPlayer";
import { getCurrentUser, twofaGate } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { buildCertSteps, computeStepViews } from "@/lib/cert";
import { fetchStepProgress } from "@/lib/cert-server";
import {
  getCertAssessment,
  type CertContent,
} from "@/data/cert-content";

/**
 * Server gate in front of every quiz and the final exam. Decides, in
 * order: accounts open, signed in, 2FA step-up done, the step
 * unlocked on this student's path, and (for the final) the 48-hour
 * retake wait after a failed attempt. Only then does it hand the
 * client-safe questions (no answers) to the player.
 */
export default async function AssessmentGate({
  slug,
  assessmentId,
  content,
}: {
  slug: string;
  assessmentId: string;
  content: CertContent;
}) {
  const mapHref = content.basePath;
  const assessment = getCertAssessment(content, assessmentId);
  const certSteps = buildCertSteps(content.lessons);
  const step = certSteps.find((s) => s.key === assessmentId);
  if (!assessment || !step) {
    return (
      <Shell title="Assessment not found">
        <p>This assessment does not exist. Head back to the path.</p>
        <BackToMap mapHref={mapHref} />
      </Shell>
    );
  }

  const heading = (
    <div>
      <p className="text-sm font-bold tracking-[0.18em] text-cs-gold-dark uppercase">
        {assessmentId === "final" ? "Final Exam" : `Quiz ${step.n}`}
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-cs-navy sm:text-4xl">
        {assessmentId === "final"
          ? "Final Exam: all nine videos"
          : `${assessment.title}: Videos ${step.block * 3 + 1} to ${step.block * 3 + 3}`}
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-cs-gray-dark/75">
        {assessment.questions.length} questions, {assessment.minutes} minutes,
        timed. You need {assessment.passPercent} percent to pass. The timer
        starts when the questions load and submits automatically at zero.
      </p>
    </div>
  );

  if (!isSupabaseConfigured()) {
    return (
      <Shell title="">
        {heading}
        <Card className="mt-6 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
            Accounts are not open yet, so assessments cannot be taken
            right now. They open with Founding Access at launch.
          </p>
          <BackToMap mapHref={mapHref} />
        </Card>
      </Shell>
    );
  }

  const user = await getCurrentUser();
  if (!user) {
    return (
      <Shell title="">
        {heading}
        <Card className="mt-6 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
            Log in or create your free account to take this assessment.
            Your result is recorded on your path.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href="/login">Log in</Button>
            <Button href="/signup" variant="secondary">
              Create account
            </Button>
          </div>
          <BackToMap mapHref={mapHref} />
        </Card>
      </Shell>
    );
  }

  if ((await twofaGate(user.id)) === "verify") {
    redirect("/verify-2fa");
  }

  const supabase = await createClient();
  const progress = await fetchStepProgress(supabase, user.id, slug);
  const view = computeStepViews(certSteps, progress).find(
    (s) => s.key === assessmentId,
  );

  if (!view || view.state === "locked") {
    return (
      <Shell title="">
        {heading}
        <Card className="mt-6 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
            This assessment is still locked.{" "}
            {assessmentId === "final"
              ? "Pass Quiz 3 to unlock the final exam."
              : `Complete Videos ${step.block * 3 + 1} to ${step.block * 3 + 3} on the path to unlock it.`}
          </p>
          <BackToMap mapHref={mapHref} />
        </Card>
      </Shell>
    );
  }

  if (view.state === "completed" && assessmentId === "final") {
    return (
      <Shell title="">
        {heading}
        <Card className="mt-6 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
            You have passed the final exam
            {view.bestScore !== null ? ` with a best score of ${view.bestScore} percent` : ""}.
            The certificate is earned and recorded on your portfolio.
          </p>
          <div className="mt-4">
            <Button href="/portfolio" variant="gold">
              See your portfolio
            </Button>
          </div>
          <BackToMap mapHref={mapHref} />
        </Card>
      </Shell>
    );
  }

  if (assessmentId === "final") {
    const { data: lastFail } = await supabase
      .from("assessment_attempts")
      .select("created_at")
      .eq("user_id", user.id)
      .eq("cert_slug", slug)
      .eq("assessment_key", "final")
      .eq("passed", false)
      .order("created_at", { ascending: false })
      .limit(1);
    const last = lastFail?.[0]?.created_at
      ? new Date(lastFail[0].created_at).getTime()
      : 0;
    const retryAt = last + 48 * 60 * 60 * 1000;
    // Server component, rendered once per request: the clock read is the point.
    // eslint-disable-next-line react-hooks/purity
    if (last && Date.now() < retryAt) {
      return (
        <Shell title="">
          {heading}
          <Card className="mt-6 p-6">
            <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
              The final exam can be retaken 48 hours after a failed
              attempt, so the time goes back into the lessons instead of
              guess and check. You can sit it again after{" "}
              {new Date(retryAt).toLocaleString()}.
            </p>
            <BackToMap mapHref={mapHref} />
          </Card>
        </Shell>
      );
    }
  }

  return (
    <div>
      {heading}
      {view.state === "completed" && (
        <p className="mt-4 rounded-lg bg-cs-light px-4 py-3 text-sm font-medium text-cs-navy">
          You have already passed this quiz
          {view.bestScore !== null
            ? ` with a best score of ${view.bestScore} percent`
            : ""}
          . Retaking it is allowed; your pass stays recorded either way.
        </p>
      )}
      <AssessmentPlayer
        certSlug={slug}
        assessment={assessment}
        mapHref={mapHref}
      />
    </div>
  );
}

function Shell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {title && (
        <h1 className="text-3xl font-extrabold tracking-tight text-cs-navy">
          {title}
        </h1>
      )}
      {children}
    </div>
  );
}

function BackToMap({ mapHref }: { mapHref: string }) {
  return (
    <p className="mt-4 text-sm">
      <Link
        href={mapHref}
        className="font-semibold text-cs-blue hover:text-cs-navy"
      >
        ← Back to the path
      </Link>
    </p>
  );
}
