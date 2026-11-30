"use client";

import { useEffect, useState } from "react";

export type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "cs-theme";

function applyTheme(mode: ThemeMode) {
  const dark =
    mode === "dark" ||
    (mode === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

/**
 * The one live setting (founder, Nov 30, 2026): light / dark / system
 * theme. Saved in localStorage on this device — it becomes an account
 * setting when accounts launch.
 */
export default function ThemeControl() {
  const [mode, setMode] = useState<ThemeMode>("system");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      setMode(stored);
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if ((localStorage.getItem(STORAGE_KEY) || "system") === "system") {
        applyTheme("system");
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function choose(next: ThemeMode) {
    setMode(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  }

  const options: { value: ThemeMode; label: string; hint: string }[] = [
    { value: "light", label: "Light", hint: "The classic CareerStack look" },
    { value: "dark", label: "Dark", hint: "Easy on the eyes at night" },
    { value: "system", label: "System", hint: "Match your device setting" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="grid gap-2 sm:grid-cols-3"
    >
      {options.map((option) => {
        const active = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => choose(option.value)}
            className={`rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue ${
              active
                ? "border-cs-blue bg-cs-light"
                : "border-cs-gray-light bg-white hover:bg-cs-gray-light"
            }`}
          >
            <span className="flex items-center justify-between">
              <span className="font-bold text-cs-navy">{option.label}</span>
              <span
                aria-hidden="true"
                className={`h-3.5 w-3.5 rounded-full border-2 ${
                  active
                    ? "border-cs-blue bg-cs-blue"
                    : "border-cs-gray-dark/30 bg-white"
                }`}
              />
            </span>
            <span className="mt-1 block text-sm text-cs-gray-dark/60">
              {option.hint}
            </span>
          </button>
        );
      })}
    </div>
  );
}
