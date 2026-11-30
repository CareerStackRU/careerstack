import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { certifications, getCertification } from "@/data/catalog";

export function generateStaticParams() {
  return certifications.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/supply-chain/certifications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const certification = getCertification(slug);
  if (!certification) return {};
  return {
    title: `${certification.title} — Supply Chain Certification`,
    description: certification.description.join(" "),
  };
}

export default async function CertificationPage({
  params,
}: PageProps<"/supply-chain/certifications/[slug]">) {
  const { slug } = await params;
  const certification = getCertification(slug);
  if (!certification) notFound();
  return <CatalogDetail item={certification} kind="certification" />;
}
