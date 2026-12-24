import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import {
  CertHomeHeader,
  CertHomeLive,
  CertHomeMapFallback,
} from "@/components/CertHome";
import { getMajorCertification, majorCatalogs } from "@/data/majors";
import { getCertContent } from "@/data/cert-content";

const MAJOR = majorCatalogs.accounting;

export function generateStaticParams() {
  return MAJOR.certifications.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/accounting/certifications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const certification = getMajorCertification("accounting", slug);
  if (!certification) return {};
  return {
    title: `${certification.title}, Accounting Certification`,
    description: certification.description.join(" "),
  };
}

export default async function AccountingCertificationPage({
  params,
}: PageProps<"/accounting/certifications/[slug]">) {
  const { slug } = await params;
  const certification = getMajorCertification("accounting", slug);
  if (!certification) notFound();

  // Certs with the full learning experience built get the progress
  // map as their home, same as Supply Chain Foundations.
  const content = getCertContent(slug);
  if (content) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
        <CertHomeHeader
          item={certification}
          backHref="/accounting#certifications"
          backLabel="Back to the Accounting hub"
        />
        <Suspense fallback={<CertHomeMapFallback />}>
          <CertHomeLive
            slug={slug}
            content={content}
            certTitle={certification.title}
          />
        </Suspense>
      </div>
    );
  }

  return (
    <CatalogDetail
      item={certification}
      kind="certification"
      backHref="/accounting#certifications"
      backLabel="Back to the Accounting hub"
      notice="The Accounting track is in development. This page is a full preview of the certification and its roadmap, but the lessons and tests cannot be taken yet. They open with the Accounting track at launch, and Founding Access members are in free when it does."
    />
  );
}
