import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { getMajorProject, majorCatalogs } from "@/data/majors";

const MAJOR = majorCatalogs.accounting;

export function generateStaticParams() {
  return MAJOR.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/accounting/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getMajorProject("accounting", slug);
  if (!project) return {};
  return {
    title: `${project.title}, Accounting Project`,
    description: project.description.join(" "),
  };
}

export default async function AccountingProjectPage({
  params,
}: PageProps<"/accounting/projects/[slug]">) {
  const { slug } = await params;
  const project = getMajorProject("accounting", slug);
  if (!project) notFound();
  return (
    <CatalogDetail
      item={project}
      kind="project"
      backHref="/accounting#projects"
      backLabel="Back to the Accounting hub"
      notice="The Accounting track is in development. This page is a full preview of the project, its dataset, and its deliverable, but the project cannot be started yet. It opens with the Accounting track at launch, and Founding Access members are in free when it does."
    />
  );
}
