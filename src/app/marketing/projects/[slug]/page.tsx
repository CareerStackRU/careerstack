import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { getMajorProject, majorCatalogs } from "@/data/majors";

const MAJOR = majorCatalogs.marketing;

export function generateStaticParams() {
  return MAJOR.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/marketing/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getMajorProject("marketing", slug);
  if (!project) return {};
  return {
    title: `${project.title}, Marketing Project`,
    description: project.description.join(" "),
  };
}

export default async function MarketingProjectPage({
  params,
}: PageProps<"/marketing/projects/[slug]">) {
  const { slug } = await params;
  const project = getMajorProject("marketing", slug);
  if (!project) notFound();
  return (
    <CatalogDetail
      item={project}
      kind="project"
      backHref="/marketing#projects"
      backLabel="Back to the Marketing hub"
      notice="The Marketing track is in development. This page is a full preview of the project, its dataset, and its deliverable, but the project cannot be started yet. It opens with the Marketing track at launch, and Founding Access members are in free when it does."
    />
  );
}
