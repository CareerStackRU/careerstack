import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogDetail from "@/components/CatalogDetail";
import { getMajorProject, majorCatalogs } from "@/data/majors";

const MAJOR = majorCatalogs.management;

export function generateStaticParams() {
  return MAJOR.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/management/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getMajorProject("management", slug);
  if (!project) return {};
  return {
    title: `${project.title}, Management Project`,
    description: project.description.join(" "),
  };
}

export default async function ManagementProjectPage({
  params,
}: PageProps<"/management/projects/[slug]">) {
  const { slug } = await params;
  const project = getMajorProject("management", slug);
  if (!project) notFound();
  return (
    <CatalogDetail
      item={project}
      kind="project"
      backHref="/management#projects"
      backLabel="Back to the Management hub"
      notice="The Management track is in development. This page is a full preview of the project, its dataset, and its deliverable, but the project cannot be started yet. It opens with the Management track at launch, and Founding Access members are in free when it does."
    />
  );
}
