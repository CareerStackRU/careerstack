import Link from "next/link";
import type { StepView } from "@/lib/cert";
import { stepHref } from "@/lib/cert";

/**
 * The certification progress map: a board-game path in the spirit of
 * Snakes and Ladders. Steps run in a serpentine: across the top row,
 * down, back across the next row, down again, through all 9 videos,
 * the 3 quizzes where they fall, and the final exam at the end.
 * Completed steps are marked, the current step is highlighted, and
 * locked steps show a lock. Unlocked steps link to their page.
 */

const ROW_SIZE = 4;

function chunkSerpentine(steps: StepView[]): StepView[][] {
  const rows: StepView[][] = [];
  for (let i = 0; i < steps.length; i += ROW_SIZE) {
    const row = steps.slice(i, i + ROW_SIZE);
    // Odd rows run right to left, like the board game.
    rows.push(rows.length % 2 === 1 ? [...row].reverse() : row);
  }
  return rows;
}

function kindLabel(step: StepView): string {
  if (step.kind === "video") return `Video ${step.n}`;
  if (step.kind === "quiz") return `Quiz ${step.n}`;
  return "Final Exam";
}

function StepBox({
  step,
  certSlug,
  position,
}: {
  step: StepView;
  certSlug: string;
  position: number;
}) {
  const done = step.state === "completed";
  const locked = step.state === "locked";
  const current = step.state === "current";

  const boxClasses = done
    ? "border-cs-blue bg-cs-blue text-white"
    : current
      ? "border-cs-gold bg-white text-cs-navy ring-4 ring-cs-gold/40"
      : locked
        ? "border-cs-gray-light bg-cs-gray-light/50 text-cs-gray-dark/50"
        : "border-cs-blue/40 bg-white text-cs-navy hover:border-cs-blue";

  const inner = (
    <>
      <span className="flex w-full items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase ${
            step.kind === "final"
              ? "bg-cs-gold text-cs-navy"
              : step.kind === "quiz"
                ? done
                  ? "bg-white/20 text-white"
                  : "bg-cs-light text-cs-blue"
                : done
                  ? "bg-white/20 text-white"
                  : "bg-cs-gray-light text-cs-gray-dark/70"
          }`}
        >
          {kindLabel(step)}
        </span>
        {done ? (
          <span aria-label="Completed" className="text-base leading-none">
            ✓
          </span>
        ) : locked ? (
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-label="Locked"
          >
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        ) : current ? (
          <span className="rounded-full bg-cs-gold px-2 py-0.5 text-[11px] font-bold text-cs-navy">
            You are here
          </span>
        ) : null}
      </span>
      <span className="mt-2 line-clamp-3 text-left text-sm leading-snug font-bold">
        {step.title}
      </span>
      <span
        className={`mt-1 text-xs ${done ? "text-white/75" : "text-cs-gray-dark/60"}`}
      >
        Step {position} of 13
        {step.kind !== "video" && step.bestScore !== null
          ? ` · Best ${step.bestScore}%`
          : ""}
        {step.kind !== "video" && step.state === "completed"
          ? " · Passed"
          : ""}
      </span>
    </>
  );

  const classes = `flex min-h-28 flex-1 flex-col rounded-2xl border-2 p-3.5 transition-colors ${boxClasses}`;
  if (locked) {
    return (
      <div className={classes} aria-disabled="true">
        {inner}
      </div>
    );
  }
  return (
    <Link href={stepHref(certSlug, step)} className={classes}>
      {inner}
    </Link>
  );
}

export default function CertPathMap({
  steps,
  certSlug,
}: {
  steps: StepView[];
  certSlug: string;
}) {
  const rows = chunkSerpentine(steps);
  const positionOf = new Map(steps.map((s, i) => [s.key, i + 1]));

  return (
    <div className="flex flex-col gap-1" role="list" aria-label="Certification path">
      {rows.map((row, rowIdx) => {
        const reversed = rowIdx % 2 === 1;
        const isLast = rowIdx === rows.length - 1;
        return (
          <div key={rowIdx} className="flex flex-col">
            <div className="flex items-stretch gap-1.5 sm:gap-2">
              {row.map((step, i) => (
                <div key={step.key} className="flex flex-1 items-center gap-1.5 sm:gap-2" role="listitem">
                  <StepBox
                    step={step}
                    certSlug={certSlug}
                    position={positionOf.get(step.key) ?? 0}
                  />
                  {i < row.length - 1 && (
                    <span
                      aria-hidden
                      className="shrink-0 text-lg font-bold text-cs-blue/50"
                    >
                      {reversed ? "←" : "→"}
                    </span>
                  )}
                </div>
              ))}
              {/* Pad short rows (the final sits alone) so the path keeps its shape. */}
              {row.length < ROW_SIZE &&
                Array.from({ length: ROW_SIZE - row.length }).map((_, i) => (
                  <div key={`pad-${i}`} className="flex-1" aria-hidden />
                ))}
            </div>
            {!isLast && (
              <div
                aria-hidden
                className={`flex py-0.5 text-lg font-bold text-cs-blue/50 ${
                  reversed ? "justify-start pl-6" : "justify-end pr-6"
                }`}
              >
                ↓
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
