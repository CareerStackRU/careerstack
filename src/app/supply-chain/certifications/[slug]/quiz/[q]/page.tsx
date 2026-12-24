import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AssessmentGate from "@/components/AssessmentGate";
import { getCertification } from "@/data/catalog";
import { getCertContent } from "@/data/cert-content";
import { FOUNDATIONS_SLUG } from "@/lib/cert";

/**
 * Session-gated route: it reads the student's auth and progress at
 * request time, so it opts out of instant-navigation prerendering
 * and blocks on the server (Cache Components auth guide pattern).
 */
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/supply-chain/certifications/[slug]/quiz/[q]">): Promise<Metadata> {
  const { slug, q } = await params;
  const cert = getCertification(slug);
  if (slug !== FOUNDATIONS_SLUG || !cert || !["1", "2", "3"].includes(q))
    return {};
  return {
    title: `Quiz ${q}, ${cert.title}`,
    description: `Timed quiz ${q} for the ${cert.title}: 10 questions, 15 minutes, 80 percent to pass.`,
  };
}

export default function QuizPage({
  params,
}: PageProps<"/supply-chain/certifications/[slug]/quiz/[q]">) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <Suspense
        fallback={
          <div className="h-40 rounded-2xl bg-cs-gray-light/60" aria-hidden />
        }
      >
        <QuizContent params={params} />
      </Suspense>
    </div>
  );
}

async function QuizContent({
  params,
}: {
  params: Promise<{ slug: string; q: string }>;
}) {
  const { slug, q } = await params;
  const content = getCertContent(slug);
  if (slug !== FOUNDATIONS_SLUG || !content || !["1", "2", "3"].includes(q))
    notFound();
  return (
    <AssessmentGate slug={slug} assessmentId={`quiz-${q}`} content={content} />
  );
}
