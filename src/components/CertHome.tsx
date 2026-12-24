import Link from "next/link";
import { redirect } from "next/navigation";
import type { CatalogItem } from "./CatalogCard";
import Button from "./Button";
import Card from "./Card";
import CertPathMap from "./CertPathMap";
import { getCurrentUser, twofaGate } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  buildCertSteps,
  certIsComplete,
  computeStepViews,
  stepHref,
  type StepProgress,
} from "@/lib/cert";
import { fetchStepProgress } from "@/lib/cert-server";
import type { CertContent } from "@/data/cert-content";

/**
 * The certification home: the progress map is the page. The header
 * and the "what you'll learn" section are static; the map itself is
 * rendered per student (or as a static preview for guests) by
 * CertHomeLive below, streamed in behind a Suspense boundary.
 */

export function CertHomeHeader({
  item,
  backHref = "/supply-chain#certifications",
  backLabel = "Back to the Supply Chain hub",
}: {
  item: CatalogItem;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div>
      <nav aria-label="Breadcrumb">
        <Link
          href={backHref}
          className="text-sm font-semibold text-cs-blue hover:text-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
        >
          ← {backLabel}
        </Link>
      </nav>
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue sm:h-20 sm:w-20">
          {item.icon}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold tracking-[0.18em] text-cs-gold-dark uppercase">
            Certification
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-cs-navy">
            {item.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {item.levelLabel && (
              <span className="inline-flex items-center gap-2 text-sm text-cs-gray-dark/70">
                Level
                <span className="rounded-full bg-cs-gold/15 px-3 py-1 text-sm font-bold text-cs-navy">
                  {item.levelLabel}
                </span>
              </span>
            )}
            <span className="rounded-full bg-cs-light px-3 py-1 text-xs font-bold text-cs-blue">
              9 videos · 3 timed quizzes · 1 final exam
            </span>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cs-gray-dark/80">
            {item.overview}
          </p>
        </div>
      </div>

      <section aria-labelledby="learn-heading" className="mt-10">
        <h2
          id="learn-heading"
          className="text-2xl font-extrabold tracking-tight text-cs-navy"
        >
          What you&apos;ll learn
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {item.highlights.map((point) => (
            <li key={point}>
              <Card className="h-full p-4">
                <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
                  {point}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export async function CertHomeLive({
  slug,
  content,
  certTitle,
}: {
  slug: string;
  content: CertContent;
  certTitle: string;
}) {
  let progress = new Map<string, StepProgress>();
  let signedIn = false;

  if (isSupabaseConfigured()) {
    const user = await getCurrentUser();
    if (user) {
      if ((await twofaGate(user.id)) === "verify") {
        redirect("/verify-2fa");
      }
      signedIn = true;
      const supabase = await createClient();
      progress = await fetchStepProgress(supabase, user.id, slug);
    }
  }

  const certSteps = buildCertSteps(content.lessons);
  const steps = computeStepViews(certSteps, progress);
  const doneCount = steps.filter((s) => s.state === "completed").length;
  const complete = certIsComplete(certSteps, progress);
  const current = steps.find((s) => s.state === "current");

  return (
    <section aria-labelledby="path-heading" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="path-heading"
            className="text-2xl font-extrabold tracking-tight text-cs-navy"
          >
            Your path
          </h2>
          <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-cs-gray-dark/70">
            Thirteen steps: nine videos, a timed quiz after every three,
            and the final exam. Pass each quiz at 80 percent to unlock
            the next block.
          </p>
        </div>
        {signedIn && (
          <p className="rounded-full bg-cs-light px-4 py-1.5 text-sm font-bold text-cs-blue">
            {complete
              ? "Certificate earned"
              : `${doneCount} of ${steps.length} steps done`}
          </p>
        )}
      </div>

      {!signedIn && (
        <div className="mt-5 rounded-2xl border-2 border-dashed border-cs-blue/30 bg-white px-6 py-5">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
            This is a preview of the path.{" "}
            <Link href="/signup" className="font-bold text-cs-blue hover:text-cs-navy">
              Create your free account
            </Link>{" "}
            or{" "}
            <Link href="/login" className="font-bold text-cs-blue hover:text-cs-navy">
              log in
            </Link>{" "}
            to start the videos, take the timed quizzes, and record your
            progress here.
          </p>
        </div>
      )}

      {complete && (
        <div className="mt-5 rounded-2xl bg-cs-navy px-6 py-5">
          <p className="text-lg font-extrabold text-white">
            You earned the {certTitle}.
          </p>
          <p className="mt-1 text-[15px] leading-relaxed text-white/75">
            The final exam is passed and the certificate is recorded on
            your portfolio.
          </p>
          <div className="mt-4">
            <Button href="/portfolio" variant="gold">
              See it on your portfolio
            </Button>
          </div>
        </div>
      )}

      <div className="mt-6">
        <CertPathMap steps={steps} basePath={content.basePath} />
      </div>

      {signedIn && !complete && current && (
        <div className="mt-8 text-center">
          <Button href={stepHref(content.basePath, current)} size="lg">
            {doneCount === 0
              ? `Start: ${current.title}`
              : `Continue: ${current.title}`}
          </Button>
        </div>
      )}
    </section>
  );
}

export function CertHomeMapFallback() {
  return (
    <section className="mt-12" aria-hidden>
      <div className="h-8 w-40 rounded-lg bg-cs-gray-light" />
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {Array.from({ length: 13 }).map((_, i) => (
          <div key={i} className="min-h-28 rounded-2xl bg-cs-gray-light/60" />
        ))}
      </div>
    </section>
  );
}
