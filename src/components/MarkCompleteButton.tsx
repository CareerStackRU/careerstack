"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClasses } from "./Button";

/**
 * Marks a video lesson complete for the signed-in student. Posts to
 * the progress route (which re-checks the block gate server-side),
 * then refreshes so the map and this page show the new state.
 */
export default function MarkCompleteButton({
  certSlug,
  stepKey,
  initialCompleted,
}: {
  certSlug: string;
  stepKey: string;
  initialCompleted: boolean;
}) {
  const router = useRouter();
  const [completed, setCompleted] = useState(initialCompleted);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (completed) {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg bg-cs-light px-5 py-2.5 text-sm font-semibold text-cs-blue">
        ✓ Lesson complete
      </p>
    );
  }

  return (
    <div>
      <button
        type="button"
        disabled={busy}
        className={buttonClasses("primary", "md")}
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            const res = await fetch("/api/cert/progress", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ certSlug, stepKey }),
            });
            if (!res.ok) throw new Error("failed");
            setCompleted(true);
            router.refresh();
          } catch {
            setError("Could not save. Check your connection and try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Saving..." : "Mark lesson complete"}
      </button>
      {error && (
        <p className="mt-2 text-sm font-medium text-red-700">{error}</p>
      )}
    </div>
  );
}
