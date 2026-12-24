import Link from "next/link";
import type { CatalogItem } from "./CatalogCard";
import Button from "./Button";
import Card from "./Card";
import DifficultyStars from "./DifficultyStars";

/**
 * Shared detail page for a project or certification: overview, what
 * you'll do/learn, difficulty, the honest dataset note (projects) or the
 * unlock-in-order roadmap (certifications), and the Founding Access CTA.
 * Accounts do not exist yet, so the CTA joins the Founding Access, there is
 * no fake enroll button.
 */
export default function CatalogDetail({
  item,
  kind,
  backHref,
  backLabel,
  notice,
}: {
  item: CatalogItem;
  kind: "project" | "certification";
  /**
   * Breadcrumb back link. Defaults to the Supply Chain hub; the
   * in-development majors pass their own hub so the shared detail page
   * works for every major (Dec 23, 2026 parity build).
   */
  backHref?: string;
  backLabel?: string;
  /**
   * Optional honest-framing banner shown under the heading. The
   * in-development majors pass one; Supply Chain passes nothing.
   */
  notice?: string;
}) {
  const isProject = kind === "project";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <nav aria-label="Breadcrumb">
        <Link
          href={
            backHref ??
            (isProject ? "/supply-chain#projects" : "/supply-chain#certifications")
          }
          className="text-sm font-semibold text-cs-blue hover:text-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
        >
          ← {backLabel ?? "Back to the Supply Chain hub"}
        </Link>
      </nav>

      {/* Heading */}
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue sm:h-20 sm:w-20">
          {item.icon}
        </span>
        <div className="min-w-0">
          <p
            className={`text-sm font-bold tracking-[0.18em] uppercase ${
              isProject ? "text-cs-blue" : "text-cs-gold-dark"
            }`}
          >
            {isProject ? "Project" : "Certification"}
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-cs-navy">
            {item.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {item.badge && (
              <span className="rounded-full bg-cs-light px-3 py-1 text-xs font-bold text-cs-blue">
                {item.badge}
              </span>
            )}
            {item.tool && (
              <span className="rounded-full bg-cs-navy px-3 py-1 text-xs font-bold text-white">
                Tool: {item.tool}
              </span>
            )}
            {item.levelLabel ? (
              <span className="inline-flex items-center gap-2 text-sm text-cs-gray-dark/60">
                Level
                <span className="rounded-full bg-cs-gold/15 px-3 py-1 text-sm font-bold text-cs-navy">
                  {item.levelLabel}
                </span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-cs-gray-dark/60">
                Difficulty
                <DifficultyStars value={item.difficulty} />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* In-development notice (in-development majors only) */}
      {notice && (
        <div className="mt-8 rounded-2xl border-2 border-dashed border-cs-blue/30 bg-white px-6 py-5">
          <span className="inline-block rounded-full bg-cs-gray-light px-3 py-1 text-xs font-bold text-cs-gray-dark/70">
            In development
          </span>
          <p className="mt-3 text-[15px] leading-relaxed text-cs-gray-dark/80">
            {notice}
          </p>
        </div>
      )}

      {/* Overview */}
      <section aria-labelledby="overview-heading" className="mt-10">
        <h2
          id="overview-heading"
          className="text-2xl font-extrabold tracking-tight text-cs-navy"
        >
          Overview
        </h2>
        <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/80">
          {item.overview}
        </p>
      </section>

      {/* Highlights */}
      <section aria-labelledby="highlights-heading" className="mt-10">
        <h2
          id="highlights-heading"
          className="text-2xl font-extrabold tracking-tight text-cs-navy"
        >
          {isProject ? "What you'll do" : "What you'll learn"}
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {item.highlights.map((point) => (
            <li key={point}>
              <Card className="h-full p-4">
                <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
                  {point}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* Project kit: downloads + tools (projects; founder, Dec 13, 2026) */}
      {item.kit && (
        <section aria-labelledby="kit-heading" className="mt-10">
          <h2
            id="kit-heading"
            className="text-2xl font-extrabold tracking-tight text-cs-navy"
          >
            Your project kit
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-cs-gray-dark/80">
            Every project starts the same way: the demo video plays right
            inside the project, and its first minutes are Max downloading
            the tool and the data with you, step by step. Everything below
            downloads from inside the project once accounts open.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Card className="h-full p-5">
              <p className="text-sm font-bold tracking-wide text-cs-navy uppercase">
                In the download
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-cs-gray-dark/80">
                {item.kit.map((file) => (
                  <li key={file}>{file}</li>
                ))}
              </ul>
            </Card>
            {item.toolsNeeded && (
              <Card className="h-full p-5">
                <p className="text-sm font-bold tracking-wide text-cs-navy uppercase">
                  The tool, free
                </p>
                {item.toolsNeeded.map((tool) => (
                  <div key={tool.name} className="mt-3">
                    {tool.href ? (
                      <a
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-cs-blue hover:text-cs-navy"
                      >
                        {tool.name} →
                      </a>
                    ) : (
                      <p className="font-bold text-cs-navy">{tool.name}</p>
                    )}
                    <p className="mt-1 text-[15px] leading-relaxed text-cs-gray-dark/80">
                      {tool.note}
                    </p>
                  </div>
                ))}
              </Card>
            )}
          </div>
        </section>
      )}

      {/* Resume payoff (projects) */}
      {item.resumeLine && (
        <section aria-labelledby="resume-heading" className="mt-10">
          <h2
            id="resume-heading"
            className="text-2xl font-extrabold tracking-tight text-cs-navy"
          >
            On your resume
          </h2>
          <div className="mt-4 rounded-2xl border-2 border-dashed border-cs-blue/40 bg-white px-6 py-5">
            <p className="text-[15px] leading-relaxed font-medium text-cs-gray-dark/90">
              “{item.resumeLine}”
            </p>
            <p className="mt-2 text-sm text-cs-gray-dark/60">
              That&apos;s the line this project earns you, backed by a
              finished dashboard or analysis in your portfolio, not just a
              claim.
            </p>
          </div>
        </section>
      )}

      {/* Dataset honesty note (projects) */}
      {item.datasetNote && (
        <section aria-labelledby="dataset-heading" className="mt-10">
          <h2
            id="dataset-heading"
            className="text-2xl font-extrabold tracking-tight text-cs-navy"
          >
            About the dataset
          </h2>
          <div className="mt-4 rounded-2xl bg-cs-light px-6 py-5">
            <p className="text-[15px] leading-relaxed text-cs-gray-dark/80">
              {item.datasetNote}
            </p>
          </div>
        </section>
      )}

      {/* Roadmap (certifications) */}
      {item.roadmap && (
        <section aria-labelledby="roadmap-heading" className="mt-10">
          <h2
            id="roadmap-heading"
            className="text-2xl font-extrabold tracking-tight text-cs-navy"
          >
            Roadmap
          </h2>
          <p className="mt-2 text-[15px] text-cs-gray-dark/70">
            Steps unlock in order, finish each one to open the next. The
            roadmap below is the planned structure for this certification;
            the lessons themselves open at launch.
          </p>
          <ol className="mt-6 flex flex-col gap-3">
            {item.roadmap.map((step, i) => (
              <li key={step.title}>
                <Card className="flex items-start gap-4 p-5">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cs-navy text-sm font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-cs-navy">
                        Step {i + 1}: {step.title}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          step.kind === "Final exam"
                            ? "bg-cs-gold text-cs-navy"
                            : step.kind === "Quiz"
                              ? "bg-cs-light text-cs-blue"
                              : "bg-cs-gray-light text-cs-gray-dark/70"
                        }`}
                      >
                        {step.kind}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-cs-gray-dark/70">
                      {step.detail}
                    </span>
                  </span>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* CTA */}
      <section className="mt-12 rounded-2xl bg-cs-navy px-6 py-8 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-white">
          {isProject
            ? "Be one of the first to build it."
            : "Be one of the first to earn it."}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">
          CareerStack accounts open at launch. Join during Founding
          Access, before public launch, and you&rsquo;re in free, for
          good. Claim your place on the list now.
        </p>
        <div className="mt-6">
          <Button
            href="/pricing#founding-access"
            variant={isProject ? "primary" : "gold"}
            size="lg"
          >
            Claim Founding Access
          </Button>
        </div>
      </section>
    </div>
  );
}
