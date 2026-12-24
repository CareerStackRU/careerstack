import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import {
  CertHomeHeader,
  CertHomeLive,
  CertHomeMapFallback,
} from "@/components/CertHome";
import { certifications, getCertification } from "@/data/catalog";
import { getCertContent } from "@/data/cert-content";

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
    title: `${certification.title}, Supply Chain Certification`,
    description: certification.description.join(" "),
  };
}

export default async function CertificationPage({
  params,
}: PageProps<"/supply-chain/certifications/[slug]">) {
  const { slug } = await params;
  const certification = getCertification(slug);
  if (!certification) notFound();

  // Certs with the full learning experience built get the progress
  // map as their home. The other certs keep the catalog detail page
  // until their content lands.
  const content = getCertContent(slug);
  if (content) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
        <CertHomeHeader item={certification} />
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

  return <CatalogDetail item={certification} kind="certification" />;
}
