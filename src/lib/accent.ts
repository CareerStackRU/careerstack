/**
 * Accent color presets (founder, Nov 30, 2026 — "make the accent colors
 * truly work"). An accent remaps the three blue tokens the whole site is
 * built from — primary (cs-blue), highlight (cs-bright), and tint
 * (cs-light) — so buttons, links, the toggle, icon accents, focus rings,
 * and the AI bubble all recolor at once. Navy headings and the
 * certification gold stay fixed as brand anchors.
 *
 * Tailwind v4 utilities reference these tokens as CSS variables, so
 * setting them on <html> recolors the site live. The default (blue)
 * clears the overrides and uses the values in globals.css.
 */
export const ACCENT_STORAGE_KEY = "cs-accent";

export type AccentKey = "blue" | "violet" | "emerald" | "crimson" | "amber";

export type Accent = {
  name: string;
  /** --color-cs-blue */
  primary: string;
  /** --color-cs-bright */
  bright: string;
  /** --color-cs-light */
  light: string;
  /** Swatch shown in Settings. */
  swatch: string;
};

export const ACCENTS: Record<AccentKey, Accent> = {
  blue: {
    name: "CareerStack Blue",
    primary: "#1557B0",
    bright: "#2563EB",
    light: "#EAF2FF",
    swatch: "#1557B0",
  },
  violet: {
    name: "Violet",
    primary: "#6D28D9",
    bright: "#8B5CF6",
    light: "#F3EFFF",
    swatch: "#7C3AED",
  },
  emerald: {
    name: "Emerald",
    primary: "#047857",
    bright: "#10B981",
    light: "#ECFDF5",
    swatch: "#059669",
  },
  crimson: {
    name: "Crimson",
    primary: "#B91C1C",
    bright: "#DC2626",
    light: "#FEF2F2",
    swatch: "#DC2626",
  },
  amber: {
    name: "Amber",
    primary: "#B45309",
    bright: "#D97706",
    light: "#FFFBEB",
    swatch: "#D97706",
  },
};

export const DEFAULT_ACCENT: AccentKey = "blue";

export function isAccentKey(value: string | null): value is AccentKey {
  return value !== null && value in ACCENTS;
}

/** Apply an accent to the live document (client only). */
export function applyAccent(key: AccentKey) {
  const style = document.documentElement.style;
  if (key === DEFAULT_ACCENT) {
    style.removeProperty("--color-cs-blue");
    style.removeProperty("--color-cs-bright");
    style.removeProperty("--color-cs-light");
    return;
  }
  const accent = ACCENTS[key];
  style.setProperty("--color-cs-blue", accent.primary);
  style.setProperty("--color-cs-bright", accent.bright);
  style.setProperty("--color-cs-light", accent.light);
}
