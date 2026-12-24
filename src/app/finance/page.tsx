import type { Metadata } from "next";
import Button from "@/components/Button";
import MajorHub from "@/components/MajorHub";
import { majorCatalogs } from "@/data/majors";

export const metadata: Metadata = {
  title: "Finance Hub",
  description:
    "The CareerStack Finance track is in development: projects built on real company data from SEC filings and Federal Reserve data, plus certifications for finance students, following the same format as the live Supply Chain track. Preview the full catalog here.",
};

export default function FinancePage() {
  return (
    <>
      {/* Intro */}
      <section className="bg-gradient-to-b from-cs-light to-white">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
            In development
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-cs-navy sm:text-5xl">
            Finance, learned by doing.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cs-gray-dark/75">
            The Finance track is being built. It works the way Supply Chain does today: projects come first, hands-on work built on real company data drawn from public filings and published reports, with certifications that support them. Preview everything below; nothing in this track can be started yet.
          </p>
        </div>
      </section>

      {/* Toggle + full catalog preview (cards link to detail pages) */}
      <MajorHub catalog={majorCatalogs.finance} />

      {/* Founding Access CTA */}
      <section className="bg-cs-navy">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Free until public launch.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
            Accounts open at launch. Join during Founding Access and your
            access is free for good, projects, certifications, and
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
