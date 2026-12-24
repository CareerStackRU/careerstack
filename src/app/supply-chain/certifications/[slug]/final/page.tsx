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
}: PageProps<"/supply-chain/certifications/[slug]/final">): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertification(slug);
  if (slug !== FOUNDATIONS_SLUG || !cert) return {};
  return {
    title: `Final Exam, ${cert.title}`,
    description: `The timed final exam for the ${cert.title}: 30 questions, 60 minutes, 80 percent to pass.`,
  };
}

export default function FinalPage({
  params,
}: PageProps<"/supply-chain/certifications/[slug]/final">) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <Suspense
        fallback={
          <div className="h-40 rounded-2xl bg-cs-gray-light/60" aria-hidden />
        }
      >
        <FinalContent params={params} />
      </Suspense>
    </div>
  );
}

async function FinalContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = getCertContent(slug);
  if (slug !== FOUNDATIONS_SLUG || !content) notFound();
  return <AssessmentGate slug={slug} assessmentId="final" content={content} />;
}
