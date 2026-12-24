import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AssessmentGate from "@/components/AssessmentGate";
import { getMajorCertification } from "@/data/majors";
import { getCertContent } from "@/data/cert-content";

/**
 * Session-gated route: it reads the student's auth and progress at
 * request time, so it opts out of instant-navigation prerendering
 * and blocks on the server (Cache Components auth guide pattern).
 */
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/accounting/certifications/[slug]/final">): Promise<Metadata> {
  const { slug } = await params;
  const cert = getMajorCertification("accounting", slug);
  if (!cert || !getCertContent(slug)) return {};
  return {
    title: `Final Exam, ${cert.title}`,
    description: `The timed final exam for the ${cert.title}: 30 questions, 60 minutes, 80 percent to pass.`,
  };
}

export default function AccountingFinalPage({
  params,
}: PageProps<"/accounting/certifications/[slug]/final">) {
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
  if (!content) notFound();
  return <AssessmentGate slug={slug} assessmentId="final" content={content} />;
}
