import {
  FOUNDATIONS_LESSONS,
  type Lesson,
} from "@/data/foundations-content";

/**
 * The certification pathway, shared by the progress map, the lesson
 * and assessment pages, and the grading/progress API routes, so the
 * gates are computed in exactly one place. Cert-agnostic: every
 * function takes the cert's step list (built from its lessons), so
 * the same pathway serves every certification.
 *
 * Pathway (certification plan, Dec 23, 2026): three blocks of three
 * videos, a timed quiz after each block, then the final exam.
 *   - Videos in a block are all available together.
 *   - A quiz unlocks when its block's three videos are complete.
 *   - Passing a quiz (80 percent) unlocks the next block.
 *   - The final unlocks when Quiz 3 is passed.
 *   - Passing the final completes the certification.
 *
 * Step state is stored per student in the cert_steps table; this
 * module turns those rows into the state the UI renders.
 */

export const FOUNDATIONS_SLUG = "supply-chain-fundamentals";

export type StepKind = "video" | "quiz" | "final";

export type CertStep = {
  key: string;
  kind: StepKind;
  /** 1-based number within its kind (video 1..9, quiz 1..3). */
  n: number;
  title: string;
  /** Block index 0..2 for videos and quizzes; 3 for the final. */
  block: number;
};

/** Build the 13-step pathway (9 videos, 3 quizzes, final) for a cert. */
export function buildCertSteps(lessons: Lesson[]): CertStep[] {
  return [
    ...lessons.map((l): CertStep => ({
      key: `video-${l.video}`,
      kind: "video",
      n: l.video,
      title: l.title,
      block: Math.floor((l.video - 1) / 3),
    })),
  ]
    .flatMap((step, i) =>
      // Insert each quiz right after its block's third video.
      (i + 1) % 3 === 0
        ? [
            step,
            {
              key: `quiz-${step.block + 1}`,
              kind: "quiz" as StepKind,
              n: step.block + 1,
              title: `Quiz ${step.block + 1}`,
              block: step.block,
            },
          ]
        : [step],
    )
    .concat([
      { key: "final", kind: "final" as StepKind, n: 1, title: "Final Exam", block: 3 },
    ]);
}

/** The Supply Chain Foundations pathway (the first cert built). */
export const CERT_STEPS: CertStep[] = buildCertSteps(FOUNDATIONS_LESSONS);

export type StepState = "completed" | "current" | "available" | "locked";

export type StepProgress = {
  status: "completed" | "passed";
  bestScore: number | null;
  attempts: number;
};

export type StepView = CertStep & {
  state: StepState;
  bestScore: number | null;
  attempts: number;
};

export function isStepDone(
  step: CertStep,
  progress: Map<string, StepProgress>,
): boolean {
  const row = progress.get(step.key);
  if (!row) return false;
  return step.kind === "video" ? row.status === "completed" : row.status === "passed";
}

export function isStepUnlocked(
  steps: CertStep[],
  step: CertStep,
  progress: Map<string, StepProgress>,
): boolean {
  if (step.kind === "video") {
    if (step.block === 0) return true;
    const gate = steps.find((s) => s.key === `quiz-${step.block}`);
    return gate ? isStepDone(gate, progress) : false;
  }
  if (step.kind === "quiz") {
    return steps
      .filter((s) => s.kind === "video" && s.block === step.block)
      .every((v) => isStepDone(v, progress));
  }
  // final
  const quiz3 = steps.find((s) => s.key === "quiz-3");
  return quiz3 ? isStepDone(quiz3, progress) : false;
}

/** Full view of the pathway for one student (or a guest: empty progress). */
export function computeStepViews(
  steps: CertStep[],
  progress: Map<string, StepProgress>,
): StepView[] {
  let currentAssigned = false;
  return steps.map((step) => {
    const row = progress.get(step.key);
    const done = isStepDone(step, progress);
    const unlocked = isStepUnlocked(steps, step, progress);
    let state: StepState;
    if (done) state = "completed";
    else if (!unlocked) state = "locked";
    else if (!currentAssigned) {
      state = "current";
      currentAssigned = true;
    } else state = "available";
    return {
      ...step,
      state,
      bestScore: row?.bestScore ?? null,
      attempts: row?.attempts ?? 0,
    };
  });
}

export function certIsComplete(
  steps: CertStep[],
  progress: Map<string, StepProgress>,
): boolean {
  const final = steps.find((s) => s.kind === "final");
  return final ? isStepDone(final, progress) : false;
}

export function stepHref(basePath: string, step: CertStep): string {
  if (step.kind === "video") return `${basePath}/lesson/${step.n}`;
  if (step.kind === "quiz") return `${basePath}/quiz/${step.n}`;
  return `${basePath}/final`;
}
