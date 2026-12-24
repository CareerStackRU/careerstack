import { Suspense } from "react";
import Link from "next/link";
import Button from "./Button";
import Card from "./Card";
import MarkCompleteButton from "./MarkCompleteButton";
import VideoEmbed from "./VideoEmbed";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  buildCertSteps,
  isStepDone,
  isStepUnlocked,
  stepHref,
  type CertStep,
} from "@/lib/cert";
import { fetchStepProgress } from "@/lib/cert-server";
import type { CertContent, Lesson } from "@/data/cert-content";

/**
 * One cert lesson page: the video slot, the mark-complete control,
 * and the lecture notes. Shared by every certification route; the
 * route wrappers resolve the catalog item and cert content, this
 * renders the lesson itself.
 */
export default function LessonView({
  slug,
  content,
  lesson,
}: {
  slug: string;
  content: CertContent;
  lesson: Lesson;
}) {
  const certHref = content.basePath;
  const certSteps = buildCertSteps(content.lessons);
  const stepIndex = certSteps.findIndex(
    (s) => s.key === `video-${lesson.video}`,
  );
  const prev: CertStep | undefined = certSteps[stepIndex - 1];
  const next: CertStep | undefined = certSteps[stepIndex + 1];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <nav aria-label="Breadcrumb">
        <Link
          href={certHref}
          className="text-sm font-semibold text-cs-blue hover:text-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
        >
          ← Back to the certification path
        </Link>
      </nav>

      <p className="mt-6 text-sm font-bold tracking-[0.18em] text-cs-gold-dark uppercase">
        Video {lesson.video} of 9
      </p>
      <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-cs-navy">
        {lesson.title}
      </h1>

      <div className="mt-6">
        <VideoEmbed youtubeId={lesson.youtubeId} title={lesson.title} />
      </div>

      <Suspense
        fallback={
          <div className="mt-6 h-11 w-52 rounded-lg bg-cs-gray-light" aria-hidden />
        }
      >
        <LessonControls slug={slug} content={content} video={lesson.video} />
      </Suspense>

      <section aria-labelledby="notes-heading" className="mt-12">
        <h2
          id="notes-heading"
          className="text-2xl font-extrabold tracking-tight text-cs-navy"
        >
          Lecture notes
        </h2>

        <h3 className="mt-6 text-lg font-bold text-cs-navy">Core concepts</h3>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-[15px] leading-relaxed text-cs-gray-dark/85">
          {lesson.coreConcepts.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-bold text-cs-navy">Key terms</h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {lesson.keyTerms.map((t) => (
            <Card key={t.term} className="p-4">
              <dt className="text-[15px] font-bold text-cs-navy">{t.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-cs-gray-dark/75">
                {t.definition}
              </dd>
            </Card>
          ))}
        </dl>

        <h3 className="mt-8 text-lg font-bold text-cs-navy">
          Anchor example
        </h3>
        <div className="mt-3 rounded-2xl bg-cs-light px-6 py-5">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/85">
            {lesson.anchorExample}
          </p>
          <p className="mt-2 text-sm text-cs-gray-dark/70">
            Classroom numbers, worked for the arithmetic, not any
            company&apos;s data.
          </p>
        </div>

        <h3 className="mt-8 text-lg font-bold text-cs-navy">
          Walk away knowing
        </h3>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[15px] leading-relaxed text-cs-gray-dark/85">
          {lesson.walkAway.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ol>

        {lesson.closing && (
          <>
            <h3 className="mt-8 text-lg font-bold text-cs-navy">
              {lesson.closing.heading}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-cs-gray-dark/85">
              {lesson.closing.body}
            </p>
          </>
        )}
      </section>

      <nav
        aria-label="Lesson navigation"
        className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-cs-gray-light pt-6"
      >
        {prev ? (
          <Button href={stepHref(certHref, prev)} variant="secondary">
            ← {prev.kind === "video" ? `Video ${prev.n}` : prev.title}
            {prev.kind === "video" ? `: ${prev.title}` : ""}
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button href={stepHref(certHref, next)}>
            {next.kind === "video"
              ? `Next: Video ${next.n}, ${next.title}`
              : next.kind === "quiz"
                ? `Next: ${next.title}`
                : "Next: Final Exam"}{" "}
            →
          </Button>
        )}
      </nav>
    </div>
  );
}

/**
 * The per-student part of the lesson page: sign-in prompt for
 * guests, a locked notice when the lesson's block has not been
 * unlocked yet, otherwise the mark-complete control. The notes
 * themselves stay visible to everyone as the preview; progress
 * credit is what the gates protect.
 */
async function LessonControls({
  slug,
  content,
  video,
}: {
  slug: string;
  content: CertContent;
  video: number;
}) {
  if (!isSupabaseConfigured()) {
    return (
      <p className="mt-6 rounded-lg bg-cs-light px-4 py-3 text-sm font-medium text-cs-navy">
        Accounts are not open yet. Progress tracking opens with Founding
        Access at launch.
      </p>
    );
  }
  const user = await getCurrentUser();
  if (!user) {
    return (
      <p className="mt-6 rounded-lg bg-cs-light px-4 py-3 text-sm font-medium text-cs-navy">
        <Link href="/login" className="font-bold text-cs-blue hover:text-cs-navy">
          Log in
        </Link>{" "}
        or{" "}
        <Link href="/signup" className="font-bold text-cs-blue hover:text-cs-navy">
          create your free account
        </Link>{" "}
        to record this lesson on your path.
      </p>
    );
  }
  const supabase = await createClient();
  const progress = await fetchStepProgress(supabase, user.id, slug);
  const certSteps = buildCertSteps(content.lessons);
  const step = certSteps.find((s) => s.key === `video-${video}`);
  if (!step) return null;
  if (!isStepUnlocked(certSteps, step, progress)) {
    return (
      <p className="mt-6 rounded-lg bg-cs-gray-light/60 px-4 py-3 text-sm font-medium text-cs-gray-dark/70">
        This lesson is in a locked block. Pass the quiz before it on the
        path to unlock it, and this lesson will count toward your
        progress.
      </p>
    );
  }
  return (
    <div className="mt-6">
      <MarkCompleteButton
        certSlug={slug}
        stepKey={step.key}
        initialCompleted={isStepDone(step, progress)}
      />
    </div>
  );
}
