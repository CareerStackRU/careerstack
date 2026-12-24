import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { getMajorCertification, majorCatalogs } from "@/data/majors";

const MAJOR = majorCatalogs.management;

export function generateStaticParams() {
  return MAJOR.certifications.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/management/certifications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const certification = getMajorCertification("management", slug);
  if (!certification) return {};
  return {
    title: `${certification.title}, Management Certification`,
    description: certification.description.join(" "),
  };
}

export default async function ManagementCertificationPage({
  params,
}: PageProps<"/management/certifications/[slug]">) {
  const { slug } = await params;
  const certification = getMajorCertification("management", slug);
  if (!certification) notFound();
  return (
    <CatalogDetail
      item={certification}
      kind="certification"
      backHref="/management#certifications"
      backLabel="Back to the Management hub"
      notice="The Management track is in development. This page is a full preview of the certification and its roadmap, but the lessons and tests cannot be taken yet. They open with the Management track at launch, and Founding Access members are in free when it does."
    />
  );
}
