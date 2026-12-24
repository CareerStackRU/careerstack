"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import CatalogCard from "./CatalogCard";
import CertProjectsToggle, { type CatalogMode } from "./CertProjectsToggle";
import {
  majorCertificationHref,
  majorProjectHref,
  type MajorCatalog,
} from "@/data/majors";

/**
 * Hub section for an in-development major (Finance, Accounting,
 * Marketing, Management, Dec 23, 2026 parity build). It mirrors the
 * Supply Chain hub exactly, heading, the Certifications/Projects
 * toggle, catalog cards linking to detail pages, so a student can
 * select and view these majors' projects and certifications the same
 * way. The honest difference is the banner: these tracks are in
 * development, everything here is a preview, and nothing in them can
 * be started or finished yet.
 */
export default function MajorHub({ catalog }: { catalog: MajorCatalog }) {
  const [mode, setMode] = useState<CatalogMode>("projects");
  const items =
    mode === "certifications" ? catalog.certifications : catalog.projects;

  // Same deep-link behavior as the Supply Chain hub:
  // /<major>#certifications lands on Certifications.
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

  return (
    <section id="catalog" className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      {/* Deep-link targets for /<major>#projects and /<major>#certifications
          (detail page back links). The hash also sets the toggle mode in
          the effect above; these spans give the browser a scroll target. */}
      <span id="projects" aria-hidden className="block scroll-mt-24" />
      <span id="certifications" aria-hidden className="block scroll-mt-24" />
      <div className="flex flex-col items-center text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-cs-navy">
          {catalog.name}
        </h2>
        <p className="mt-2 text-lg text-cs-gray-dark/70">
          Choose how you want to grow your skills.
        </p>
        <div className="mt-8 flex w-full justify-center">
          <CertProjectsToggle value={mode} onChange={handleChange} />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border-2 border-dashed border-cs-blue/30 bg-white px-6 py-5 text-center">
        <span className="inline-block rounded-full bg-cs-gray-light px-3 py-1 text-xs font-bold text-cs-gray-dark/70">
          In development
        </span>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-cs-gray-dark/75">
          This track is in development. You can look through every{" "}
          {catalog.name} project and certification below, the same way you
          can on the Supply Chain track, but nothing here can be started
          or finished yet. Supply Chain is the live track today.
        </p>
      </div>

      <div className="mt-10">
        <h3 className="text-2xl font-bold text-cs-navy">
          {mode === "certifications" ? "Certifications" : "Projects"}
        </h3>
        <p className="mt-1 text-[15px] text-cs-gray-dark/70">
          {mode === "certifications"
            ? "Structured lessons and assessments that prove what you learned."
            : "Apply your knowledge with real-world projects and build your portfolio."}
        </p>

        <div className="mt-6 flex flex-col gap-4">
          {items.map((item) => (
            <CatalogCard
              key={item.title}
              item={item}
              href={
                mode === "certifications"
                  ? majorCertificationHref(catalog.key, item)
                  : majorProjectHref(catalog.key, item)
              }
            />
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-cs-light px-6 py-5 text-center">
          <p className="font-semibold text-cs-navy">
            More {mode === "certifications" ? "certifications" : "projects"}{" "}
            coming soon.
          </p>
          <p className="mt-1 text-sm text-cs-gray-dark/70">
            We&rsquo;re adding new hands-on{" "}
            {mode === "certifications" ? "certifications" : "projects"}{" "}
            regularly to help you build in-demand skills.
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
