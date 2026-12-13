import type { Metadata } from "next";
import Button from "@/components/Button";
import ImportanceSection from "@/components/ImportanceSection";
import SelectMajor from "@/components/SelectMajor";

export const metadata: Metadata = {
  title: { absolute: "CareerStack — Learn. Build. Prove." },
  description:
    "CareerStack helps business students turn coursework into real projects, portfolios, and verifiable certificates, starting with Supply Chain at Rutgers.",
};

/**
 * Homepage, per the founder's Nov 30 sketch: a hook, not a catalog.
 * Header (kept) → hero message → "Select a major" carousel → why
 * projects/certifications matter → Founding Access close → footer (kept).
 * Projects and certifications live ONLY on each major's own page.
 */
export default function Home() {
  return (
    <>
      {/* Hero — the hook */}
      <section className="bg-gradient-to-b from-cs-light to-white">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-20 pb-6 text-center sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
            Learn. Build. Prove.
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-cs-navy sm:text-5xl">
            Graduate with more than a GPA.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cs-gray-dark/75">
            CareerStack turns your coursework into a showcase of valuable
            skills — hands-on projects built on real company data, and
            certifications that prove what you can do.
          </p>
        </div>
      </section>

      {/* Select a major — carousel */}
      <SelectMajor />

      {/* Why projects / certifications matter */}
      <ImportanceSection />

      {/* Closing call to action */}
      <section className="mt-20 bg-cs-navy">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Your first project is the first line of proof.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
            CareerStack is in its founding window: join before public
            launch and it&rsquo;s free — for good. Pick your major, work a
            real dataset, and finish with something you can actually show —
            not just a course you sat through.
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
