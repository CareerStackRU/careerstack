"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "cs-cookie-notice";

/**
 * Storage notice (founder checklist, Dec 13, 2026). CareerStack sets no
 * tracking cookies — the only thing stored is on-device display
 * preferences — so this is an honest notice, not a consent gate for
 * trackers. It renders only after mount (the server never shows it) and
 * only until dismissed; the dismissal itself is one of the preferences
 * the Cookie Policy names.
 */
export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      // Storage unavailable (private mode etc.) — show nothing rather
      // than nag on every page.
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, "seen");
    } catch {
      // If we cannot store the dismissal, just close for this view.
    }
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 rounded-2xl border border-cs-gray-light bg-white p-4 shadow-lg sm:flex-row sm:items-center sm:p-5">
        <p className="flex-1 text-sm leading-relaxed text-cs-gray-dark/80">
          <strong className="text-cs-navy">No tracking cookies here.</strong>{" "}
          CareerStack only stores your theme and accent choices on your own
          device. Details in the{" "}
          <Link
            href="/cookie-policy"
            className="font-semibold text-cs-blue hover:text-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
          >
            Cookie Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 rounded-lg bg-cs-blue px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
