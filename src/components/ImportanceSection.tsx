import Card from "./Card";

/**
 * Homepage "why it matters" section from the founder's Nov 30 sketch:
 * a visual on the left, text explaining the importance of projects and
 * certifications on the right.
 *
 * The visual is a REAL attributed quote (founder's pick, Nov 30):
 * Chike Aguh, former Chief Innovation Officer at the U.S. Department of
 * Labor, quoted in Salesforce's "The death of the resume" — linked as
 * the source. It is styled as an editorial pull-quote, NOT dressed up
 * as a screenshot or social post.
 */
const points = [
  "Recruiters skim a resume in seconds. A transcript tells them you passed — finished projects give them something real to land on.",
  "Projects become your interview stories: the dataset you worked, the decision you made, the result you can point to.",
  "Certifications structure the learning and verify you actually finished — proof, not promises.",
];

export default function ImportanceSection() {
  return (
    <section
      aria-labelledby="importance-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-20 sm:px-6"
    >
      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* Visual: the Aguh pull-quote */}
        <div>
          <Card className="p-8 shadow-lg">
            <span
              aria-hidden="true"
              className="text-6xl leading-none font-extrabold text-cs-blue"
            >
              &ldquo;
            </span>
            <blockquote className="-mt-4">
              <p className="text-2xl leading-snug font-bold text-cs-navy">
                Instead of showing me your resume, show me the work
                you&rsquo;ve done, things you&rsquo;ve built. It&rsquo;s the
                portfolio model.
              </p>
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cs-navy text-sm font-extrabold text-white"
              >
                CA
              </span>
              <span>
                <span className="block font-bold text-cs-navy">
                  Chike Aguh
                </span>
                <span className="block text-sm text-cs-gray-dark/60">
                  Former Chief Innovation Officer, U.S. Department of Labor
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm text-cs-gray-dark/50">
              Quoted in{" "}
              <a
                href="https://www.salesforce.com/blog/death-of-resume/?bc=OTH"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-cs-blue underline decoration-cs-blue/40 underline-offset-2 hover:text-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
              >
                &ldquo;The death of the resume&rdquo; — Salesforce
              </a>
            </p>
          </Card>
        </div>

        {/* Text: why projects and certifications matter */}
        <div>
          <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
            Why it matters
          </p>
          <h2
            id="importance-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-cs-navy"
          >
            A GPA says you passed. A portfolio proves you can do the work.
          </h2>
          <div className="mt-5 flex flex-col gap-4">
            {points.map((point) => (
              <p
                key={point}
                className="flex gap-2.5 text-base leading-relaxed text-cs-gray-dark/80"
              >
                <span aria-hidden="true" className="font-bold text-cs-blue">
                  ✓
                </span>
                {point}
              </p>
            ))}
          </div>
          <p className="mt-5 text-base leading-relaxed text-cs-gray-dark/80">
            That&rsquo;s the whole idea behind CareerStack: you don&rsquo;t
            just learn the concepts — you leave with the work to show for it.
          </p>
        </div>
      </div>
    </section>
  );
}
