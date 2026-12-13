"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "./Button";
import Card from "./Card";
import DifficultyStars from "./DifficultyStars";
import {
  certifications,
  projects,
  certificationHref,
  projectHref,
} from "@/data/catalog";
import {
  exitDemo,
  loadProfile,
  useDemoMode,
  type DemoProfile,
} from "@/lib/demo";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * My Portfolio. Before accounts exist this page has two states:
 * locked (the honest default, portfolios belong to accounts) and
 * guest preview, which shows Max exactly what a logged-in student's
 * portfolio will look like: identity, and their projects and
 * certifications inside the portfolio (founder direction, Dec 13,
 * 2026). Founder design rule, same day: the portfolio shows only
 * what a student has STARTED or earned, no zero counters (no
 * "0 / 3 completed", no "0 bullets earned"), because a new student
 * should not be greeted by a wall of zeros. Sections appear and fill
 * as the student works. All demo state is device-local; see
 * lib/demo.ts for the removal note.
 */
export default function PortfolioView() {
  const demo = useDemoMode();
  const [profile, setProfile] = useState<DemoProfile | null>(null);

  useEffect(() => {
    if (demo) setProfile(loadProfile());
  }, [demo]);

  if (!demo) {
    return (
      <div className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
        <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
          My Portfolio
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
          Your proof of work lives here
        </h1>
        <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/75">
          {isSupabaseConfigured()
            ? "Portfolios belong to accounts. Log in to see yours, or create a free account during Founding Access."
            : "Portfolios belong to accounts, and accounts open at launch. Join during Founding Access and yours starts the day signup opens, or take the guest preview for a look around now."}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Button href="/login" size="lg" className="w-full">
            {isSupabaseConfigured() ? "Log in" : "Log in / guest preview"}
          </Button>
          <Button href="/pricing#founding-access" variant="secondary" size="lg" className="w-full">
            Claim Founding Access
          </Button>
        </div>
      </div>
    );
  }

  // A new student has started nothing; real progress data replaces
  // these empty lists when accounts land (Chunk 4).
  const startedProjects: typeof projects = [];
  const startedCertifications: typeof certifications = [];

  const name = profile?.name.trim() || "Guest Student";
  const school = profile?.school.trim() || "Rutgers University";
  const major = profile?.major.trim() || "Supply Chain Management";
  const gradYear = profile?.gradYear.trim() || "2028";
  const initial = name.charAt(0).toUpperCase() || "G";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-cs-blue/40 bg-cs-light px-4 py-3">
        <p className="flex-1 text-sm leading-relaxed font-semibold text-cs-navy">
          Guest preview, this is what a logged-in student sees. Demo
          data lives on this device only; the preview comes out before
          real accounts launch.
        </p>
        <button
          type="button"
          onClick={exitDemo}
          className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-cs-blue"
        >
          Exit preview
        </button>
      </div>

      <Card className="mt-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cs-blue text-2xl font-extrabold text-white">
            {initial}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-3xl font-extrabold tracking-tight text-cs-navy">
              {name}
            </h1>
            <p className="mt-0.5 text-[15px] text-cs-gray-dark/75">
              {major} · {school} · Class of {gradYear}
            </p>
          </div>
          <span className="rounded-full bg-cs-blue px-3 py-1 text-xs font-bold text-white">
            Founding Access, preview
          </span>
        </div>
      </Card>

      {/* Only STARTED projects appear here (founder rule, Dec 13,
          2026). Real progress tracking arrives with accounts
          (Chunk 4); a brand-new portfolio is empty by design. */}
      <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-cs-navy">
        My projects
      </h2>
      {startedProjects.length === 0 ? (
        <Card className="mt-4 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/75">
            No projects started yet. When you start one, it lives here
            with your progress, until then,{" "}
            <Link
              href="/supply-chain"
              className="font-semibold text-cs-blue hover:text-cs-navy"
            >
              browse the Supply Chain projects
            </Link>{" "}
            and pick your first.
          </p>
        </Card>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {startedProjects.map((project) => (
            <Card
              key={project.slug}
              className="flex flex-wrap items-center gap-4 p-5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold text-cs-navy">{project.title}</p>
                  {project.tool && (
                    <span className="rounded-full bg-cs-navy px-2.5 py-0.5 text-xs font-bold text-white">
                      {project.tool}
                    </span>
                  )}
                </div>
                <div className="mt-1.5">
                  <DifficultyStars value={project.difficulty} />
                </div>
              </div>
              <span className="rounded-full bg-cs-light px-2.5 py-0.5 text-xs font-bold text-cs-blue">
                In progress
              </span>
              <Link
                href={projectHref(project)}
                className="text-sm font-bold text-cs-blue hover:text-cs-navy"
              >
                Continue →
              </Link>
            </Card>
          ))}
        </div>
      )}

      <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-cs-navy">
        My certifications
      </h2>
      {startedCertifications.length === 0 ? (
        <Card className="mt-4 p-6">
          <p className="text-[15px] leading-relaxed text-cs-gray-dark/75">
            No certifications started yet. Certifications you begin show
            up here with your roadmap progress.{" "}
            <Link
              href="/supply-chain#certifications"
              className="font-semibold text-cs-blue hover:text-cs-navy"
            >
              see the Supply Chain certifications
            </Link>{" "}
            when you&rsquo;re ready.
          </p>
        </Card>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {startedCertifications.map((cert) => (
            <Card
              key={cert.slug}
              className="flex flex-wrap items-center gap-4 p-5"
            >
              <div className="min-w-0 flex-1">
                <p className="font-bold text-cs-navy">{cert.title}</p>
                {cert.levelLabel && (
                  <span className="mt-1.5 inline-block rounded-full bg-cs-gold px-2.5 py-0.5 text-xs font-bold text-cs-navy">
                    {cert.levelLabel}
                  </span>
                )}
              </div>
              <span className="rounded-full bg-cs-light px-2.5 py-0.5 text-xs font-bold text-cs-blue">
                In progress
              </span>
              <Link
                href={certificationHref(cert)}
                className="text-sm font-bold text-cs-blue hover:text-cs-navy"
              >
                Continue →
              </Link>
            </Card>
          ))}
        </div>
      )}

      {/* Resume bullets: the section itself only appears once a
          student has earned one (founder rule, Dec 13, 2026), no
          empty "0 earned" placeholder. Earned bullets arrive with
          real project completion in Chunk 5. */}

      <p className="mt-8 text-center text-sm text-cs-gray-dark/70">
        Want to change the name and details above?{" "}
        <Link
          href="/settings"
          className="font-semibold text-cs-blue hover:text-cs-navy"
        >
          Open Settings
        </Link>
        . In preview, your profile actually saves.
      </p>
    </div>
  );
}
