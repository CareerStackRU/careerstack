"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import CertProjectsToggle, { type CatalogMode } from "./CertProjectsToggle";

/**
 * Hub section for a major whose track is still in development
 * (Marketing and Management, added Dec 23, 2026). It mirrors the
 * Supply Chain hub's structure, heading, the Certifications/Projects
 * toggle, and the Founding Access call to action, but where Supply
 * Chain lists catalog cards, these tracks show an honest in-development
 * panel. No projects or certifications are listed, because none exist
 * for these majors yet.
 */
export default function MajorComingSoon({ major }: { major: string }) {
  const [mode, setMode] = useState<CatalogMode>("projects");

  // Same deep-link behavior as the Supply Chain hub:
  // #certifications lands on Certifications.
  useEffect(() => {
    if (window.location.hash === "#certifications") {
      setMode("certifications");
    }
  }, []);

  const handleChange = (next: CatalogMode) => {
    setMode(next);
    window.history.replaceState(
      null,
      "",
      next === "certifications" ? "#certifications" : "#projects",
    );
  };

  const modeLabel = mode === "certifications" ? "Certifications" : "Projects";

  return (
    <section id="catalog" className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-cs-navy">
          {major}
        </h2>
        <p className="mt-2 text-lg text-cs-gray-dark/70">
          Choose how you want to grow your skills.
        </p>
        <div className="mt-8 flex w-full justify-center">
          <CertProjectsToggle value={mode} onChange={handleChange} />
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-2xl font-bold text-cs-navy">{modeLabel}</h3>
        <p className="mt-1 text-[15px] text-cs-gray-dark/70">
          {mode === "certifications"
            ? "Structured lessons and assessments that prove what you learned."
            : "Apply your knowledge with real-world projects and build your portfolio."}
        </p>

        <div className="mt-6 rounded-2xl border-2 border-dashed border-cs-blue/30 bg-white px-6 py-10 text-center">
          <span className="inline-block rounded-full bg-cs-gray-light px-3 py-1 text-xs font-bold text-cs-gray-dark/70">
            In development
          </span>
          <p className="mx-auto mt-4 max-w-xl text-lg font-semibold text-cs-navy">
            {major} {mode === "certifications" ? "certifications" : "projects"}{" "}
            are in the works.
          </p>
          <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-cs-gray-dark/70">
            {mode === "certifications"
              ? `They will follow the CareerStack format: structured lessons and assessments that prove what you learned, built to sit next to the ${major} projects. Nothing in this track is available yet.`
              : `They will follow the CareerStack format: hands-on work built on real company data drawn from public filings and published reports, ending in a finished piece for your portfolio. Nothing in this track is available yet.`}
          </p>
        </div>

        <div className="mt-4 rounded-2xl bg-cs-light px-6 py-5 text-center">
          <p className="font-semibold text-cs-navy">
            Supply Chain is the live track today.
          </p>
          <p className="mt-1 text-sm text-cs-gray-dark/70">
            Join during Founding Access and every track is included as new
            majors open, at no extra cost.
          </p>
        </div>

        <div className="mt-8 text-center">
          {mode === "projects" ? (
            <Button href="/pricing#founding-access" size="lg">
              Claim Founding Access
            </Button>
          ) : (
            <Button href="/pricing#founding-access" variant="gold" size="lg">
              Claim Founding Access
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
