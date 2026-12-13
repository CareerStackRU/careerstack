import Link from "next/link";
import Card from "./Card";
import Button from "./Button";
import {
  certificationHref,
  getCertification,
  getProject,
  projectHref,
} from "@/data/catalog";
import type { Profile } from "@/lib/auth";

export type ProgressRow = {
  item_type: "project" | "certification";
  item_slug: string;
  status: "started" | "completed";
};

/**
 * The REAL portfolio (accounts chunk), rendered on the server from
 * the student's own rows. Same founder design rules as the guest
 * preview, because they were right: only items the student has
 * STARTED appear, no zero counters anywhere, and the Resume Bullets
 * section exists only once a bullet has actually been earned.
 */
export default function PortfolioLive({
  profile,
  progress,
}: {
  profile: Profile;
  progress: ProgressRow[];
}) {
  const startedProjects = progress
    .filter((r) => r.item_type === "project")
    .map((r) => ({ row: r, item: getProject(r.item_slug) }))
    .filter((x) => x.item);
  const startedCerts = progress
    .filter((r) => r.item_type === "certification")
    .map((r) => ({ row: r, item: getCertification(r.item_slug) }))
    .filter((x) => x.item);
  const earnedBullets = startedProjects
    .filter((x) => x.row.status === "completed" && x.item?.resumeLine)
    .map((x) => x.item!.resumeLine!);

  const identityLine = [profile.school, profile.major, profile.grad_year]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        My Portfolio
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        {profile.full_name || "Your portfolio"}
      </h1>
      {identityLine && (
        <p className="mt-2 text-base text-cs-gray-dark/70">{identityLine}</p>
      )}
      <p className="mt-1 text-sm text-cs-gray-dark/60">{profile.email}</p>

      <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-cs-navy">
        My Projects
      </h2>
      {startedProjects.length === 0 ? (
        <Card className="mt-4 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/75">
            No projects started yet. Projects you begin show up here
            with your progress.{" "}
            <Link
              href="/supply-chain#projects"
              className="font-semibold text-cs-blue hover:text-cs-navy"
            >
              Browse Supply Chain projects
            </Link>
          </p>
        </Card>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {startedProjects.map(({ row, item }) => (
            <Card key={row.item_slug} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-cs-navy">
                    {item!.title}
                  </p>
                  <p className="text-sm text-cs-gray-dark/60">{item!.tool}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    row.status === "completed"
                      ? "bg-cs-blue text-white"
                      : "bg-cs-light text-cs-blue"
                  }`}
                >
                  {row.status === "completed" ? "Completed" : "In progress"}
                </span>
              </div>
              <div className="mt-3">
                <Button href={projectHref(item!)} size="sm" variant="secondary">
                  {row.status === "completed" ? "Review project" : "Continue project"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-cs-navy">
        My Certifications
      </h2>
      {startedCerts.length === 0 ? (
        <Card className="mt-4 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/75">
            No certifications started yet. Certifications you begin
            show up here with your roadmap progress.{" "}
            <Link
              href="/supply-chain#certifications"
              className="font-semibold text-cs-blue hover:text-cs-navy"
            >
              See the Supply Chain certifications
            </Link>
          </p>
        </Card>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {startedCerts.map(({ row, item }) => (
            <Card key={row.item_slug} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-cs-navy">
                    {item!.title}
                  </p>
                  <p className="text-sm text-cs-gray-dark/60">
                    Supply Chain certification
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    row.status === "completed"
                      ? "bg-cs-gold text-cs-navy"
                      : "bg-cs-light text-cs-blue"
                  }`}
                >
                  {row.status === "completed" ? "Earned" : "In progress"}
                </span>
              </div>
              <div className="mt-3">
                <Button
                  href={certificationHref(item!)}
                  size="sm"
                  variant="secondary"
                >
                  {row.status === "completed" ? "Review certification" : "Continue certification"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {earnedBullets.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-cs-navy">
            Resume Bullets
          </h2>
          <Card className="mt-4 p-6">
            <ul className="list-disc space-y-2 pl-6 text-[15px] leading-relaxed text-cs-gray-dark/80">
              {earnedBullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-cs-gray-dark/60">
              Copy these onto your resume and LinkedIn exactly as
              written. They describe work you actually did.
            </p>
          </Card>
        </>
      )}

      <p className="mt-10 text-center text-sm text-cs-gray-dark/70">
        Want to change the name and details above?{" "}
        <Link
          href="/settings"
          className="font-semibold text-cs-blue hover:text-cs-navy"
        >
          Open Settings
        </Link>
        .
      </p>
    </div>
  );
}
