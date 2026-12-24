import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/LessonView";
import { getCertification } from "@/data/catalog";
import { getCertContent } from "@/data/cert-content";
import { FOUNDATIONS_SLUG } from "@/lib/cert";

const CERT_SLUG = FOUNDATIONS_SLUG;

export function generateStaticParams() {
  const content = getCertContent(CERT_SLUG);
  return (content?.lessons ?? []).map((l) => ({
    slug: CERT_SLUG,
    n: String(l.video),
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/supply-chain/certifications/[slug]/lesson/[n]">): Promise<Metadata> {
  const { slug, n } = await params;
  const content = getCertContent(slug);
  const lesson = content?.lessons.find((l) => l.video === Number(n));
  const cert = getCertification(slug);
  if (slug !== CERT_SLUG || !lesson || !cert) return {};
  return {
    title: `Video ${lesson.video}: ${lesson.title}, ${cert.title}`,
    description: lesson.coreConcepts[0] ?? cert.description.join(" "),
  };
}

export default async function LessonPage({
  params,
}: PageProps<"/supply-chain/certifications/[slug]/lesson/[n]">) {
  const { slug, n } = await params;
  const cert = getCertification(slug);
  const content = getCertContent(slug);
  const lesson = content?.lessons.find((l) => l.video === Number(n));
  if (slug !== CERT_SLUG || !cert || !content || !lesson) notFound();

  return <LessonView slug={slug} content={content} lesson={lesson} />;
}
