"use client";

import { useEffect, useState } from "react";
import {
  ACCENTS,
  ACCENT_STORAGE_KEY,
  applyAccent,
  isAccentKey,
  type AccentKey,
} from "@/lib/accent";

/**
 * Accent color picker (live, like the theme): saved in localStorage on
 * this device and applied site-wide the moment it's picked.
 */
export default function AccentControl() {
  const [accent, setAccent] = useState<AccentKey>("blue");

  useEffect(() => {
    const stored = localStorage.getItem(ACCENT_STORAGE_KEY);
    if (isAccentKey(stored)) setAccent(stored);
  }, []);

  function choose(next: AccentKey) {
    setAccent(next);
    localStorage.setItem(ACCENT_STORAGE_KEY, next);
    applyAccent(next);
  }

  return (
    <div role="radiogroup" aria-label="Accent color" className="flex flex-wrap gap-3">
      {(Object.keys(ACCENTS) as AccentKey[]).map((key) => {
        const preset = ACCENTS[key];
        const active = accent === key;
        return (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => choose(key)}
            className={`flex items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue ${
              active
                ? "border-cs-blue bg-cs-light"
                : "border-cs-gray-light bg-white hover:bg-cs-gray-light"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-7 w-7 rounded-full"
              style={{ backgroundColor: preset.swatch }}
            />
            <span className="text-sm font-bold text-cs-navy">
              {preset.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
