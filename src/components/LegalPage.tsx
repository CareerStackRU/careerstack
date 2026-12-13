import type { ReactNode } from "react";

/**
 * Shared shell for the draft legal pages. Both are plain-language drafts
 * for a pre-launch platform and are labeled as such on the page itself.
 */
export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
      <p className="inline-flex rounded-full bg-cs-gold px-3 py-1 text-xs font-bold text-cs-navy">
        Draft — updated December 2026
      </p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-cs-navy">
        {title}
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-cs-gray-dark/70">
        This is a plain-language draft published ahead of CareerStack&rsquo;s
        launch. It will be reviewed and finalized before accounts open. If
        anything here is unclear, email{" "}
        <a
          href="mailto:max@careerstack.us"
          className="font-semibold text-cs-blue hover:text-cs-navy"
        >
          max@careerstack.us
        </a>
        .
      </p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-extrabold tracking-tight text-cs-navy">
        {heading}
      </h2>
      <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-cs-gray-dark/80">
        {children}
      </div>
    </section>
  );
}
