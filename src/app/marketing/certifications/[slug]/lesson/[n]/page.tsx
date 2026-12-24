import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/LessonView";
import { getMajorCertification, majorCatalogs } from "@/data/majors";
import { getCertContent } from "@/data/cert-content";

const MAJOR = majorCatalogs.marketing;

export function generateStaticParams() {
  return MAJOR.certifications.flatMap((c) => {
    const content = getCertContent(c.slug);
    return (content?.lessons ?? []).map((l) => ({
      slug: c.slug,
      n: String(l.video),
    }));
  });
}

export async function generateMetadata({
  params,
}: PageProps<"/marketing/certifications/[slug]/lesson/[n]">): Promise<Metadata> {
  const { slug, n } = await params;
  const content = getCertContent(slug);
  const lesson = content?.lessons.find((l) => l.video === Number(n));
  const cert = getMajorCertification("marketing", slug);
  if (!lesson || !cert) return {};
  return {
    title: `Video ${lesson.video}: ${lesson.title}, ${cert.title}`,
    description: lesson.coreConcepts[0] ?? cert.description.join(" "),
  };
}

export default async function MarketingLessonPage({
  params,
}: PageProps<"/marketing/certifications/[slug]/lesson/[n]">) {
  const { slug, n } = await params;
  const cert = getMajorCertification("marketing", slug);
  const content = getCertContent(slug);
  const lesson = content?.lessons.find((l) => l.video === Number(n));
  if (!cert || !content || !lesson) notFound();

  return <LessonView slug={slug} content={content} lesson={lesson} />;
}
