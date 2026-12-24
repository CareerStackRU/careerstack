import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { getMajorCertification, majorCatalogs } from "@/data/majors";

const MAJOR = majorCatalogs.marketing;

export function generateStaticParams() {
  return MAJOR.certifications.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/marketing/certifications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const certification = getMajorCertification("marketing", slug);
  if (!certification) return {};
  return {
    title: `${certification.title}, Marketing Certification`,
    description: certification.description.join(" "),
  };
}

export default async function MarketingCertificationPage({
  params,
}: PageProps<"/marketing/certifications/[slug]">) {
  const { slug } = await params;
  const certification = getMajorCertification("marketing", slug);
  if (!certification) notFound();
  return (
    <CatalogDetail
      item={certification}
      kind="certification"
      backHref="/marketing#certifications"
      backLabel="Back to the Marketing hub"
      notice="The Marketing track is in development. This page is a full preview of the certification and its roadmap, but the lessons and tests cannot be taken yet. They open with the Marketing track at launch, and Founding Access members are in free when it does."
    />
  );
}
