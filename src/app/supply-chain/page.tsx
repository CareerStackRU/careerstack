import type { Metadata } from "next";
import Button from "@/components/Button";
import SupplyChainHub from "@/components/SupplyChainHub";

export const metadata: Metadata = {
  title: "Supply Chain Hub",
  description:
    "Supply Chain projects that pair a real tool with a big company's real public data — Tableau visuals on Nike's supplier network, an Excel inventory model of J&J vs. Pfizer, SQL queries over Walmart sales — plus certifications that prove what you learned.",
};

export default function SupplyChainPage() {
  return (
    <>
      {/* Intro */}
      <section className="bg-gradient-to-b from-cs-light to-white">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
            The launch track
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-cs-navy sm:text-5xl">
            Supply Chain, learned by doing.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cs-gray-dark/75">
            Projects come first at CareerStack: hands-on work built on real
            company data drawn from public filings and published reports.
            Certifications support them — structured lessons and assessments
            that prove what you learned along the way.
          </p>
        </div>
      </section>

      {/* Toggle + full catalog (cards link to detail pages) */}
      <SupplyChainHub />

      {/* Founding Access CTA */}
      <section className="bg-cs-navy">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Free until public launch.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
            Accounts open at launch. Join during Founding Access and your
            access is free for good — projects, certifications, and
            portfolio included.
          </p>
          <div className="mt-7">
            <Button href="/pricing#founding-access" size="lg">
              Claim Founding Access
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
