"use client";

import { useEffect, useState } from "react";

/**
 * Guest preview mode (founder, Dec 13, 2026). A device-local demo login
 * so Max can see and click through the logged-in experience — My
 * Portfolio, unlocked Settings — before real accounts exist. It is a
 * preview, not an account: everything lives in this browser's local
 * storage, nothing reaches a server, and every surface that uses it
 * is labeled "Guest preview".
 *
 * REMOVAL: this whole demo comes out before real accounts launch
 * (Chunk 4). Delete this file, GuestPreview, PortfolioView's demo
 * branch, SettingsSections' demo branches, and Header's demo state.
 */

export const DEMO_KEY = "cs-demo";
const PROFILE_KEY = "cs-demo-profile";
const PREFS_KEY = "cs-demo-prefs";
const EVENT = "cs-demo-change";

export type DemoProfile = {
  name: string;
  school: string;
  major: string;
  gradYear: string;
  email: string;
  phone: string;
};

export const EMPTY_PROFILE: DemoProfile = {
  name: "",
  school: "",
  major: "",
  gradYear: "",
  email: "",
  phone: "",
};

export type DemoPrefs = {
  newProjects: boolean;
  reminders: boolean;
  weeklySummary: boolean;
  publicPortfolio: boolean;
};

export const DEFAULT_PREFS: DemoPrefs = {
  newProjects: true,
  reminders: false,
  weeklySummary: false,
  publicPortfolio: false,
};

function notify() {
  window.dispatchEvent(new Event(EVENT));
}

export function enterDemo() {
  try {
    localStorage.setItem(DEMO_KEY, "1");
  } catch {
    /* storage unavailable — preview simply won't persist */
  }
  notify();
}

export function exitDemo() {
  try {
    localStorage.removeItem(DEMO_KEY);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PREFS_KEY);
  } catch {
    /* ignore */
  }
  notify();
}

export function useDemoMode(): boolean {
  const [demo, setDemo] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        setDemo(localStorage.getItem(DEMO_KEY) === "1");
      } catch {
        setDemo(false);
      }
    };
    read();
    window.addEventListener(EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return demo;
}

export function loadProfile(): DemoProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return { ...EMPTY_PROFILE, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return EMPTY_PROFILE;
}

export function saveProfile(profile: DemoProfile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    /* ignore */
  }
}

export function loadPrefs(): DemoPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return DEFAULT_PREFS;
}

export function savePrefs(prefs: DemoPrefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* ignore */
  }
}
