import type { ReactNode } from "react";
import Link from "next/link";
import Card from "./Card";
import DifficultyStars from "./DifficultyStars";
import { ChevronRightIcon } from "./icons";

export type RoadmapStep = {
  title: string;
  kind: "Lesson" | "Video" | "Quiz" | "Final test" | "Check-in";
  detail: string;
};

export type CatalogItem = {
  title: string;
  /** URL segment for the detail page, e.g. "nike-supplier-network". */
  slug: string;
  /**
   * Projects only: the real tool the project is paired with (founder,
   * Dec 13, 2026) — every project is a tool + a big company's data, so
   * the pairing is the product. Shown as a chip on the card and detail.
   */
  tool?: string;
  /**
   * Projects only: the polished resume/LinkedIn bullet a student earns
   * by finishing the project, shown verbatim on the detail page.
   */
  resumeLine?: string;
  /** Two short description lines, rendered as bullets like the sketches. */
  description: string[];
  /** 0–5 */
  difficulty: number;
  /**
   * Certifications only: a level word ("Beginner" / "Intermediate" /
   * "Advanced") shown instead of difficulty stars, so switching between
   * Projects and Certifications reads as clearly different (founder,
   * Nov 30, 2026).
   */
  levelLabel?: string;
  icon: ReactNode;
  /** Optional badge, e.g. "Real dataset" on projects. */
  badge?: string;
  /**
   * Projects only: the downloadable files in the project kit (founder,
   * Dec 13, 2026) — the dataset and supporting documents a student
   * downloads from inside the project. Downloads open with accounts;
   * the detail page lists them now so students know exactly what a
   * project includes.
   */
  kit?: string[];
  /**
   * Projects only: the free tool(s) the project runs in, with the
   * official download page where one exists. Max demonstrates
   * downloading the tool and the data in the demo video.
   */
  toolsNeeded?: { name: string; note: string; href?: string }[];
  /** Detail page: one-paragraph overview. */
  overview: string;
  /**
   * Detail page bullets — "What you'll do" for projects,
   * "What you'll learn" for certifications.
   */
  highlights: string[];
  /** Projects only: honest note about where the dataset comes from. */
  datasetNote?: string;
  /** Certifications only: ordered roadmap; steps unlock in order. */
  roadmap?: RoadmapStep[];
};

/** Row card used for both certifications and projects in the hub lists. */
export default function CatalogCard({
  item,
  href,
}: {
  item: CatalogItem;
  /** When set, the whole card links to the item's detail page. */
  href?: string;
}) {
  const card = (
    <Card
      className={`flex items-center gap-4 p-5 transition-shadow hover:shadow-md sm:gap-5 sm:p-6 ${
        href ? "group-hover:shadow-md" : ""
      }`}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue sm:h-16 sm:w-16">
        {item.icon}
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-cs-navy">{item.title}</span>
          {item.badge && (
            <span className="rounded-full bg-cs-light px-2.5 py-0.5 text-xs font-bold text-cs-blue">
              {item.badge}
            </span>
          )}
          {item.tool && (
            <span className="rounded-full bg-cs-navy px-2.5 py-0.5 text-xs font-bold text-white">
              {item.tool}
            </span>
          )}
        </span>
        <span className="mt-1 block">
          {item.description.map((line) => (
            <span
              key={line}
              className="block text-sm leading-relaxed text-cs-gray-dark/70"
            >
              • {line}
            </span>
          ))}
        </span>
      </span>

      {item.levelLabel ? (
        <span className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
          <span className="text-xs font-medium text-cs-gray-dark/70">
            Level
          </span>
          <span className="rounded-full bg-cs-gold/15 px-3 py-1 text-sm font-bold text-cs-navy">
            {item.levelLabel}
          </span>
        </span>
      ) : (
        <span className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
          <span className="text-xs font-medium text-cs-gray-dark/70">
            Difficulty
          </span>
          <DifficultyStars value={item.difficulty} />
        </span>
      )}

      <ChevronRightIcon className="h-5 w-5 shrink-0 text-cs-bright" />
    </Card>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={`${item.title} — view details`}
        className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
      >
        {card}
      </Link>
    );
  }
  return card;
}
