import Card from "./Card";
import { AwardIcon, TruckIcon, UserIcon } from "./icons";

/**
 * Homepage "why it matters" section from the founder's Nov 30 sketch:
 * a visual on the left, text explaining the importance of projects and
 * certifications on the right.
 *
 * HONESTY NOTE: the founder sketched "a screenshot of a LinkedIn comment
 * about the importance of projects." We do NOT fabricate social proof —
 * no invented person, quote, or LinkedIn screenshot. The visual is our
 * own clearly-labeled example portfolio card instead. Swap in a real
 * screenshot/quote only when a real one exists (with permission).
 */
const exampleProjects = [
  {
    title: "Inventory Optimization",
    line: "Analyzed real inventory data to reduce holding costs.",
  },
  {
    title: "Procurement Spend Analysis",
    line: "Found cost-saving patterns in real company spend data.",
  },
];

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
        {/* Visual: example portfolio (our own mock, labeled as an example) */}
        <div>
          <Card className="overflow-hidden p-0 shadow-lg">
            <div className="flex items-center gap-3 bg-cs-navy px-6 py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white">
                <UserIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-bold text-white">
                  Supply Chain Student
                </span>
                <span className="block text-sm text-white/70">
                  Rutgers Business School · Portfolio
                </span>
              </span>
            </div>
            <div className="px-6 py-5">
              <p className="text-xs font-bold tracking-[0.14em] text-cs-gray-dark/50 uppercase">
                Projects
              </p>
              <div className="mt-3 flex flex-col gap-3">
                {exampleProjects.map((p) => (
                  <div key={p.title} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue">
                      <TruckIcon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2 font-bold text-cs-navy">
                        {p.title}
                        <span className="rounded-full bg-cs-light px-2 py-0.5 text-[11px] font-bold text-cs-blue">
                          Real dataset
                        </span>
                      </span>
                      <span className="block text-sm text-cs-gray-dark/70">
                        {p.line}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs font-bold tracking-[0.14em] text-cs-gray-dark/50 uppercase">
                Certifications
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-gold">
                  <AwardIcon className="h-5 w-5" />
                </span>
                <span className="font-bold text-cs-navy">
                  Supply Chain Fundamentals
                  <span className="block text-sm font-normal text-cs-gray-dark/70">
                    Verified CareerStack certificate
                  </span>
                </span>
              </div>
            </div>
          </Card>
          <p className="mt-3 text-center text-sm text-cs-gray-dark/50">
            An example portfolio — the kind every CareerStack student
            graduates with.
          </p>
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
