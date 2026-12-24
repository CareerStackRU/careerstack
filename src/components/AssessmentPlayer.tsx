"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonClasses } from "./Button";
import Card from "./Card";
import type { Assessment } from "@/data/foundations-content";

/**
 * The timed assessment player. All questions sit on one page under a
 * sticky timer bar: students can scan, answer in any order, and see
 * what is left unanswered before submitting. The countdown submits
 * automatically at zero. Nothing about the correct answers is in
 * this component or the page payload: answers go to the grading
 * route, which grades server-side and returns the score, the pass
 * verdict, and the per-question explanations only after submission.
 */

type GradeResult = {
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  passPercent: number;
  results: {
    questionId: string;
    chosen: number | null;
    correctIndex: number;
    correct: boolean;
    explanation: string;
  }[];
};

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function AssessmentPlayer({
  certSlug,
  assessment,
  mapHref,
}: {
  certSlug: string;
  assessment: Assessment;
  mapHref: string;
}) {
  const router = useRouter();
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => assessment.questions.map(() => null),
  );
  const [secondsLeft, setSecondsLeft] = useState(assessment.minutes * 60);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [error, setError] = useState("");
  const submittedRef = useRef(false);

  const answeredCount = answers.filter((a) => a !== null).length;

  async function submit() {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/cert/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certSlug,
          assessmentKey: assessment.id,
          answers,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        submittedRef.current = false;
        if (data?.error === "cooldown") {
          setError(
            `The final can be retaken after ${new Date(data.retryAt).toLocaleString()}. Head back to the lessons in the meantime.`,
          );
        } else if (data?.error === "locked") {
          setError(
            "This assessment is locked. Finish the steps before it on the path first.",
          );
        } else {
          setError("Grading failed. Your answers are still here, try again.");
        }
        return;
      }
      setResult(data as GradeResult);
      router.refresh();
    } catch {
      submittedRef.current = false;
      setError("Grading failed. Your answers are still here, try again.");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    if (result) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [result]);

  useEffect(() => {
    if (secondsLeft === 0 && !result && !submittedRef.current) {
      void submit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, result]);

  if (result) {
    const byId = new Map(result.results.map((r) => [r.questionId, r]));
    return (
      <div>
        <Card
          className={`p-6 text-center ${
            result.passed ? "border-cs-blue" : "border-cs-gold"
          }`}
        >
          <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
            {assessment.title} result
          </p>
          <p className="mt-2 text-4xl font-extrabold text-cs-navy">
            {result.score} of {result.total} · {result.percent}%
          </p>
          <p className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-cs-gray-dark/80">
            {result.passed
              ? `Passed. The bar is ${result.passPercent} percent, and this attempt is recorded on your path.`
              : `Not yet. The bar is ${result.passPercent} percent. Review the explanations below, revisit the lessons, and retake it when you are ready.`}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href={mapHref} className={buttonClasses("primary", "md")}>
              Back to the path
            </Link>
            {!result.passed && assessment.id !== "final" && (
              <button
                type="button"
                className={buttonClasses("secondary", "md")}
                onClick={() => window.location.reload()}
              >
                Retake now
              </button>
            )}
          </div>
        </Card>

        <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-cs-navy">
          Review
        </h2>
        <div className="mt-4 flex flex-col gap-4">
          {assessment.questions.map((q, i) => {
            const r = byId.get(q.id);
            if (!r) return null;
            return (
              <Card key={q.id} className="p-5">
                <p className="text-sm font-bold text-cs-gray-dark/70">
                  Question {i + 1} · {q.type} · Video {q.video}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed font-medium text-cs-gray-dark/90">
                  {q.prompt}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {q.options.map((opt, oi) => {
                    const isCorrect = oi === r.correctIndex;
                    const isChosen = oi === r.chosen;
                    return (
                      <li
                        key={oi}
                        className={`rounded-lg px-3 py-2 text-sm leading-relaxed ${
                          isCorrect
                            ? "bg-cs-light font-semibold text-cs-navy"
                            : isChosen
                              ? "bg-red-50 text-red-900"
                              : "text-cs-gray-dark/70"
                        }`}
                      >
                        {"ABCD"[oi]}. {opt}
                        {isCorrect ? " · Correct" : isChosen ? " · Your answer" : ""}
                      </li>
                    );
                  })}
                </ul>
                {r.chosen === null && (
                  <p className="mt-2 text-sm font-medium text-red-800">
                    You did not answer this one.
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-cs-gray-dark/75">
                  {r.explanation}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-4 border-b border-cs-gray-light bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-cs-navy">
            {assessment.title} · {assessment.questions.length} questions ·{" "}
            {answeredCount} answered
          </p>
          <p
            className={`rounded-full px-3 py-1 font-mono text-sm font-bold ${
              secondsLeft <= 60
                ? "bg-red-50 text-red-800"
                : "bg-cs-light text-cs-blue"
            }`}
            aria-live="off"
          >
            {formatClock(secondsLeft)} left
          </p>
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4">
        {assessment.questions.map((q, i) => (
          <Card key={q.id} className="p-5">
            <p className="text-sm font-bold text-cs-gray-dark/70">
              Question {i + 1} · {q.type} · Video {q.video}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed font-medium text-cs-gray-dark/90">
              {q.prompt}
            </p>
            <div className="mt-3 space-y-2">
              {q.options.map((opt, oi) => (
                <label
                  key={oi}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 text-sm leading-relaxed transition-colors ${
                    answers[i] === oi
                      ? "border-cs-blue bg-cs-light font-semibold text-cs-navy"
                      : "border-cs-gray-light text-cs-gray-dark/80 hover:border-cs-blue/50"
                  }`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    className="mt-0.5 accent-cs-blue"
                    checked={answers[i] === oi}
                    onChange={() =>
                      setAnswers((prev) => {
                        const next = [...prev];
                        next[i] = oi;
                        return next;
                      })
                    }
                  />
                  <span>
                    <span className="font-bold">{"ABCD"[oi]}.</span> {opt}
                  </span>
                </label>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={submitting}
          className={buttonClasses("primary", "lg")}
          onClick={() => void submit()}
        >
          {submitting ? "Grading..." : "Submit for grading"}
        </button>
        <p className="text-sm text-cs-gray-dark/70">
          {answeredCount} of {assessment.questions.length} answered. Unanswered
          questions count as wrong. The timer submits automatically at zero.
        </p>
      </div>
    </div>
  );
}
