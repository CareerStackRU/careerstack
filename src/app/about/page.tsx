import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "About",
  description:
    "CareerStack is being built by a Rutgers business student for business students — proof of skill over GPA alone.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        About CareerStack
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Built by a student, for students.
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-cs-gray-dark/80">
        <p>
          CareerStack is being built by a Rutgers business student who kept
          running into the same problem every business student knows: a GPA
          doesn&rsquo;t show what you can actually do. Employers ask for
          experience, internships ask for experience, and the coursework that
          fills a transcript rarely turns into anything you can put in front
          of a recruiter.
        </p>
        <p>
          So CareerStack starts from the other end. Instead of more content
          to sit through, it gives students real work: projects built on real
          company data drawn from public filings and published reports, using
          the same categories of tools the field uses — spreadsheets,
          dashboards, and ERP-style workflows. Every finished project becomes
          portfolio proof you can link on a resume and LinkedIn, and short
          certifications back it up by testing what you learned.
        </p>
        <p>
          The mission is simple: <strong>proof of skill over GPA alone.</strong>
        </p>
      </div>

      <section aria-labelledby="stands-heading" className="mt-12">
        <h2
          id="stands-heading"
          className="text-2xl font-extrabold tracking-tight text-cs-navy"
        >
          Where it stands
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <h3 className="font-bold text-cs-navy">Starting at Rutgers</h3>
            <p className="mt-1 text-sm leading-relaxed text-cs-gray-dark/70">
              CareerStack launches with Supply Chain Management for Rutgers
              Business School students first.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-bold text-cs-navy">Pre-launch</h3>
            <p className="mt-1 text-sm leading-relaxed text-cs-gray-dark/70">
              The platform is in active development. Accounts, projects, and
              certifications open at launch — no one can sign up yet, and this
              site doesn&rsquo;t pretend otherwise.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-bold text-cs-navy">Growing by major</h3>
            <p className="mt-1 text-sm leading-relaxed text-cs-gray-dark/70">
              Finance and Accounting tracks are planned next, once the Supply
              Chain track is proven with real students.
            </p>
          </Card>
        </div>
      </section>

      <section aria-labelledby="honest-heading" className="mt-12">
        <h2
          id="honest-heading"
          className="text-2xl font-extrabold tracking-tight text-cs-navy"
        >
          What we won&rsquo;t do
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-cs-gray-dark/80">
          <li>
            No fake results. You&rsquo;ll never see invented testimonials,
            placement stats, or employer endorsements on this site.
          </li>
          <li>
            No borrowed credibility. CareerStack certificates are issued by
            CareerStack — they are not university credit, and they are not
            endorsed by Rutgers University or any employer.
          </li>
          <li>
            No pretending a project was a job. Projects use companies&rsquo;
            public data; completing one doesn&rsquo;t mean you worked for
            that company, and we&rsquo;ll always frame it that way.
          </li>
        </ul>
      </section>

      <section className="mt-12 rounded-2xl bg-cs-navy px-6 py-8 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-white">
          Sound like something you&rsquo;d use?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">
          Join during Founding Access — before public launch — and
          it&rsquo;s free for good. See how it works.
        </p>
        <div className="mt-6">
          <Button href="/pricing#founding-access" size="lg">
            Claim Founding Access
          </Button>
        </div>
      </section>
    </div>
  );
}
