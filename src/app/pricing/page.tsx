import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "CareerStack is free during Founding Access — join before public launch and keep it free. Planned post-launch pricing is about $5/month. Nothing is for sale yet.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
          Pricing
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
          Free until public launch.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-cs-gray-dark/75">
          CareerStack hasn&rsquo;t launched yet, and there is nothing to buy
          today — no checkout, no payment page. Here is exactly how pricing
          will work when signup opens.
        </p>
      </div>

      {/* Founding Access */}
      <section id="founding-access" aria-labelledby="founding-heading" className="mt-12 scroll-mt-24">
        <Card className="border-cs-blue p-7 ring-1 ring-cs-blue sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="founding-heading"
              className="text-2xl font-extrabold tracking-tight text-cs-navy"
            >
              Founding Access
            </h2>
            <span className="rounded-full bg-cs-blue px-3 py-1 text-xs font-bold text-white">
              Limited time — pre-launch
            </span>
          </div>
          <p className="mt-4 text-base leading-relaxed text-cs-gray-dark/80">
            CareerStack is in its founding window. Everyone who joins
            before public launch gets full access <strong>free</strong> —
            every project, certification, and portfolio feature in the
            Supply Chain track — and keeps it free after launch. Founding
            Members are the students who help prove this works, and their
            feedback shapes what gets built next.
          </p>
          <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/80">
            <strong>Founding Access closes the day CareerStack opens to
            the public.</strong> There is no second founding window — after
            that, new members join at the regular planned price.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[15px] leading-relaxed text-cs-gray-dark/80">
            <li>Full access to the Supply Chain track at launch</li>
            <li>All launch projects and certifications included</li>
            <li>A direct line to the founder — your feedback builds the roadmap</li>
          </ul>
          <p className="mt-5 text-[15px] leading-relaxed text-cs-gray-dark/70">
            <strong>How to join:</strong> signup opens at launch — accounts
            don&rsquo;t exist yet, so there is no form to fill out today.
            Follow{" "}
            <a
              href="https://www.instagram.com/career_stack/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cs-blue hover:text-cs-navy"
            >
              @career_stack on Instagram
            </a>{" "}
            for the launch announcement — everyone who signs up during
            Founding Access is in free, for good.
          </p>
        </Card>
      </section>

      {/* Planned pricing */}
      <section aria-labelledby="planned-heading" className="mt-10">
        <Card className="p-7 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="planned-heading"
              className="text-2xl font-extrabold tracking-tight text-cs-navy"
            >
              After Founding Access
            </h2>
            <span className="rounded-full bg-cs-gray-light px-3 py-1 text-xs font-bold text-cs-gray-dark/60">
              Planned — not final
            </span>
          </div>
          <p className="mt-4 text-base leading-relaxed text-cs-gray-dark/80">
            Once Founding Access closes at public launch, the planned price is{" "}
            <strong>about $5/month</strong> for full access. That number is a
            plan, not a promise: final pricing will be set before paid signup
            opens, published here, and nobody will ever be charged anything
            without seeing it first.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-cs-gray-dark/70">
            Founding Members keep their free access — joining during the
            founding window is the deal, and it stays honored.
          </p>
        </Card>
      </section>

      <section className="mt-12 rounded-2xl bg-cs-navy px-6 py-8 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-white">
          Want in before it closes?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">
          Take a look at what you&rsquo;ll get access to — the Supply Chain
          track is already mapped out.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/supply-chain" size="lg">
            Explore the Supply Chain track
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Ask a question
          </Button>
        </div>
      </section>
    </div>
  );
}
