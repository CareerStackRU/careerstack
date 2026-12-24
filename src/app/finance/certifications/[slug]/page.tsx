import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { getMajorCertification, majorCatalogs } from "@/data/majors";

const MAJOR = majorCatalogs.finance;

export function generateStaticParams() {
  return MAJOR.certifications.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/finance/certifications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const certification = getMajorCertification("finance", slug);
  if (!certification) return {};
  return {
    title: `${certification.title}, Finance Certification`,
    description: certification.description.join(" "),
  };
}

export default async function FinanceCertificationPage({
  params,
}: PageProps<"/finance/certifications/[slug]">) {
  const { slug } = await params;
  const certification = getMajorCertification("finance", slug);
  if (!certification) notFound();
  return (
    <CatalogDetail
      item={certification}
      kind="certification"
      backHref="/finance#certifications"
      backLabel="Back to the Finance hub"
      notice="The Finance track is in development. This page is a full preview of the certification and its roadmap, but the lessons and tests cannot be taken yet. They open with the Finance track at launch, and Founding Access members are in free when it does."
    />
  );
}
