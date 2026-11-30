import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";
import MajorsCarousel from "@/components/MajorsCarousel";
import {
  CartIcon,
  ChartIcon,
  ClipboardListIcon,
  TruckIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: "CareerStack — Learn. Build. Prove." },
  description:
    "CareerStack helps business students turn coursework into real projects, portfolios, and verifiable certificates, starting with Supply Chain at Rutgers.",
};

const steps = [
  {
    title: "Learn",
    line: "Short, structured lessons on the concepts behind the work — starting with supply chain fundamentals.",
  },
  {
    title: "Build",
    line: "Hands-on projects built on real company datasets, using the tools the field actually uses.",
  },
  {
    title: "Prove",
    line: "A portfolio of finished work and verifiable certificates you can link on your resume and LinkedIn.",
  },
];

const whyPoints = [
  {
    title: "Proof over GPA",
    line: "A transcript says you sat in the class. A finished project shows what you can actually do. CareerStack turns coursework into work you can link on your resume and LinkedIn.",
    icon: <ClipboardListIcon className="h-7 w-7" />,
  },
  {
    title: "Real company data",
    line: "Projects are built from real company data drawn from public filings and published reports — real numbers, cleaned and structured for learning.",
    icon: <CartIcon className="h-7 w-7" />,
  },
  {
    title: "Tools the field uses",
    line: "Spreadsheets, dashboards, and ERP-style workflows. You practice with the same categories of tools supply chain teams use every day.",
    icon: <ChartIcon className="h-7 w-7" />,
  },
  {
    title: "Built for students",
    line: "Short, structured, and own-pace. No filler and no semester-long commitment — real progress you can make between classes.",
    icon: <TruckIcon className="h-7 w-7" />,
  },
];

/**
 * "Recent in Business" from the sketch, framed honestly for pre-launch:
 * this is a preview of the student news briefings that arrive with the
 * social/news work. No headlines, dates, or articles exist yet — and none
 * are fabricated here.
 */
const briefingTopics = [
  {
    topic: "Supply Chain",
    line: "Ports, shipping, inventory, and the companies moving the world's goods.",
  },
  {
    topic: "Markets & Companies",
    line: "Earnings, deals, and business moves — translated into plain student language.",
  },
  {
    topic: "Careers",
    line: "Internships, hiring trends, and what employers are asking for right now.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-cs-light to-white">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
            Learn. Build. Prove.
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-cs-navy sm:text-5xl">
            Graduate with proof, not just a GPA.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cs-gray-dark/75">
            CareerStack helps business students turn coursework into real
            projects, portfolios, and verifiable certificates, starting with
            Supply Chain at Rutgers.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/supply-chain" size="lg">
              Start your first project
            </Button>
            <Button href="/supply-chain#certifications" variant="secondary" size="lg">
              Explore certifications
            </Button>
          </div>
        </div>
      </section>

      {/* Major picker — the homepage hooks and routes; catalogs live on each major's own page */}
      <MajorsCarousel />

      {/* How it works */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-cs-navy">
          How it works
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <Card key={step.title} className="p-6">
              <p className="text-sm font-bold text-cs-bright">
                STEP {i + 1}
              </p>
              <h3 className="mt-1 text-xl font-bold text-cs-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cs-gray-dark/70">
                {step.line}
              </p>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button href="/supply-chain" variant="secondary">
            See it in the Supply Chain hub
          </Button>
        </div>
      </section>

      {/* Why CareerStack */}
      <section
        aria-labelledby="why-heading"
        className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6"
      >
        <h2
          id="why-heading"
          className="text-center text-3xl font-extrabold tracking-tight text-cs-navy"
        >
          Why CareerStack
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {whyPoints.map((point) => (
            <Card key={point.title} className="flex gap-4 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue">
                {point.icon}
              </span>
              <span>
                <h3 className="text-lg font-bold text-cs-navy">
                  {point.title}
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-cs-gray-dark/70">
                  {point.line}
                </p>
              </span>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent in Business — honest pre-launch preview, no fabricated news */}
      <section
        aria-labelledby="news-heading"
        className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6"
      >
        <h2
          id="news-heading"
          className="text-center text-3xl font-extrabold tracking-tight text-cs-navy"
        >
          Recent in Business
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-lg text-cs-gray-dark/70">
          Coming with launch: short briefings on what&rsquo;s happening in
          business, written for students. Here&rsquo;s what they&rsquo;ll
          cover.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {briefingTopics.map((item) => (
            <Card key={item.topic} className="p-6">
              <h3 className="text-lg font-bold text-cs-navy">{item.topic}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cs-gray-dark/70">
                {item.line}
              </p>
              <p className="mt-4 text-xs font-bold tracking-wide text-cs-blue uppercase">
                Briefings start at launch
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-cs-navy">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Your first project is the first line of proof.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
            Pick a project, work a real dataset, and finish with something you
            can actually show — not just a course you sat through.
          </p>
          <div className="mt-7">
            <Button href="/pricing#founding-100" size="lg">
              Join the Founding 100
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
