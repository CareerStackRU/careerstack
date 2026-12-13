"use client";

import { useEffect, useState, type ReactNode } from "react";
import Card from "./Card";
import {
  exitDemo,
  loadPrefs,
  loadProfile,
  savePrefs,
  saveProfile,
  useDemoMode,
  type DemoPrefs,
  type DemoProfile,
} from "@/lib/demo";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/client";
import SettingsLive from "./SettingsLive";

/**
 * The account-gated Settings sections. Normally they render disabled,
 * they belong to accounts that don't exist yet. In guest preview mode
 * (see lib/demo.ts) Profile, Notifications, Privacy, and Account unlock
 * and genuinely work, saved to this device only. Security and
 * Integrations stay locked even in preview: real 2FA can't be faked,
 * and LinkedIn sync is "Not ready yet" (founder, Dec 13, 2026).
 */

function Section({
  title,
  description,
  badge,
  children,
}: {
  title: string;
  description: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-extrabold tracking-tight text-cs-navy">
          {title}
        </h2>
        {badge && (
          <span className="rounded-full bg-cs-gray-light px-2.5 py-0.5 text-xs font-bold text-cs-gray-dark/70">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm leading-relaxed text-cs-gray-dark/70">
        {description}
      </p>
      <div className="mt-5">{children}</div>
    </Card>
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked?: boolean;
  onChange?: (value: boolean) => void;
}) {
  const interactive = onChange !== undefined;
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-semibold text-cs-navy">{label}</p>
        <p className="text-sm text-cs-gray-dark/70">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={interactive ? !!checked : undefined}
        aria-label={label}
        onClick={interactive ? () => onChange(!checked) : undefined}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          interactive && checked ? "bg-cs-blue" : "bg-cs-gray-light"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
            interactive && checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3 py-2 text-[15px] text-cs-navy placeholder:text-cs-gray-dark/40";

export default function SettingsSections() {
  const demo = useDemoMode();
  // Live mode: accounts configured and a real session exists. Then
  // the real sections (SettingsLive) replace the preview/locked ones.
  const live = isSupabaseConfigured();
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    if (!live) return;
    const supabase = createClient();
    supabase.auth
      .getUser()
      .then(({ data: { user } }) => setAuthed(!!user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setAuthed(!!session?.user),
    );
    return () => sub.subscription.unsubscribe();
  }, [live]);
  const [profile, setProfile] = useState<DemoProfile>({
    name: "",
    school: "",
    major: "",
    gradYear: "",
    email: "",
    phone: "",
  });
  const [prefs, setPrefs] = useState<DemoPrefs>({
    newProjects: true,
    reminders: false,
    weeklySummary: false,
    publicPortfolio: false,
  });

  useEffect(() => {
    if (demo) {
      setProfile(loadProfile());
      setPrefs(loadPrefs());
    }
  }, [demo]);

  const updateProfile = (patch: Partial<DemoProfile>) => {
    const next = { ...profile, ...patch };
    setProfile(next);
    saveProfile(next);
  };

  const updatePrefs = (patch: Partial<DemoPrefs>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    savePrefs(next);
  };

  const exportData = () => {
    const data = {
      profile: loadProfile(),
      preferences: loadPrefs(),
      note: "Guest preview export, demo data stored on this device only.",
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "careerstack-guest-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const gatedBadge = demo ? "Guest preview" : "With accounts";

  if (live && authed) return <SettingsLive />;

  return (
    <>
      {/* Profile, unlocks in guest preview */}
      <fieldset disabled={!demo} className="border-0 p-0">
        <div className={demo ? undefined : "opacity-60"}>
          <Section
            title="Profile"
            description="What shows on your portfolio and certificates."
            badge={gatedBadge}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Full name
                </span>
                <input
                  className={inputClasses}
                  placeholder="Your name"
                  value={profile.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  School
                </span>
                <input
                  className={inputClasses}
                  placeholder="Rutgers University"
                  value={profile.school}
                  onChange={(e) => updateProfile({ school: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Major
                </span>
                <input
                  className={inputClasses}
                  placeholder="Supply Chain Management"
                  value={profile.major}
                  onChange={(e) => updateProfile({ major: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Graduation year
                </span>
                <input
                  className={inputClasses}
                  placeholder="2028"
                  value={profile.gradYear}
                  onChange={(e) =>
                    updateProfile({ gradYear: e.target.value })
                  }
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Email
                </span>
                <input
                  type="email"
                  className={inputClasses}
                  placeholder="you@school.edu"
                  value={profile.email}
                  onChange={(e) => updateProfile({ email: e.target.value })}
                />
                <span className="mt-1 block text-sm text-cs-gray-dark/70">
                  Where notifications and your 2FA sign-in codes go. You
                  can change it here anytime.
                </span>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Phone <span className="font-normal text-cs-gray-dark/70">(optional)</span>
                </span>
                <input
                  type="tel"
                  className={inputClasses}
                  placeholder="(555) 123-4567"
                  value={profile.phone}
                  onChange={(e) => updateProfile({ phone: e.target.value })}
                />
                <span className="mt-1 block text-sm text-cs-gray-dark/70">
                  Only if you want text notifications, never required.
                </span>
              </label>
            </div>
            {demo && (
              <p className="mt-3 text-sm text-cs-gray-dark/70">
                Saved on this device only, try it: your name shows up on
                My Portfolio.
              </p>
            )}
          </Section>
        </div>
      </fieldset>

      {/* Integrations + Security, locked even in preview */}
      <fieldset disabled className="border-0 p-0">
        <div className="flex flex-col gap-6 opacity-60">
          <Section
            title="Integrations"
            description="Connect CareerStack to the places your career already lives."
            badge="Not ready yet"
          >
            <div className="flex items-center justify-between gap-4 py-1">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-cs-blue text-base font-extrabold text-white">
                  in
                </span>
                <div>
                  <p className="font-semibold text-cs-navy">LinkedIn sync</p>
                  <p className="text-sm text-cs-gray-dark/70">
                    Automatically post when you earn a certification or
                    publish a project.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="shrink-0 rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue"
              >
                Connect
              </button>
            </div>
            <p className="mt-3 text-sm text-cs-gray-dark/70">
              Full auto-posting needs LinkedIn&rsquo;s API approval; a
              one-click share may launch first.
            </p>
          </Section>

          <Section
            title="Security"
            description="Keep your account and your work safe."
            badge="With real accounts"
          >
            <div className="divide-y divide-cs-gray-light">
              <Toggle
                label="Two-factor authentication (2FA)"
                hint="Signing in takes a one-time code we email you, no authenticator app needed (founder decision, Dec 13, 2026)."
              />
              <div className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="font-semibold text-cs-navy">Password</p>
                  <p className="text-sm text-cs-gray-dark/70">
                    Change your password and review active sessions.
                  </p>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue"
                >
                  Change
                </button>
              </div>
            </div>
          </Section>
        </div>
      </fieldset>

      {/* Notifications, Privacy, Account, unlock in guest preview */}
      <fieldset disabled={!demo} className="border-0 p-0">
        <div
          className={`flex flex-col gap-6 ${demo ? "" : "opacity-60"}`}
        >
          <Section
            title="Notifications"
            description="Email, only when it is worth your time."
            badge={gatedBadge}
          >
            <div className="divide-y divide-cs-gray-light">
              <Toggle
                label="New projects in your major"
                hint="When a project or certification drops for your track."
                checked={prefs.newProjects}
                onChange={
                  demo ? (v) => updatePrefs({ newProjects: v }) : undefined
                }
              />
              <Toggle
                label="Progress reminders"
                hint="A nudge when a roadmap or project sits unfinished."
                checked={prefs.reminders}
                onChange={
                  demo ? (v) => updatePrefs({ reminders: v }) : undefined
                }
              />
              <Toggle
                label="Weekly progress summary"
                hint="Your week on CareerStack, every Monday."
                checked={prefs.weeklySummary}
                onChange={
                  demo ? (v) => updatePrefs({ weeklySummary: v }) : undefined
                }
              />
            </div>
          </Section>

          <Section
            title="Privacy"
            description="You decide who sees your work."
            badge={gatedBadge}
          >
            <div className="divide-y divide-cs-gray-light">
              <Toggle
                label="Public portfolio"
                hint="A shareable link for your resume and LinkedIn. Off means only you can see it."
                checked={prefs.publicPortfolio}
                onChange={
                  demo
                    ? (v) => updatePrefs({ publicPortfolio: v })
                    : undefined
                }
              />
            </div>
          </Section>

          <Section
            title="Account"
            description="Your plan and your data."
            badge={gatedBadge}
          >
            <div className="flex flex-col gap-3 text-[15px]">
              <p className="text-cs-gray-dark/75">
                Plan:{" "}
                <strong className="text-cs-navy">
                  {demo ? "Guest preview" : "Not joined yet"}
                </strong>{" "}
                ·{" "}
                {demo
                  ? "demo only; nothing here is saved to a server."
                  : "Founding Access is free until public launch."}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={demo ? exportData : undefined}
                  className="rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue"
                >
                  Export my data
                </button>
                {demo ? (
                  <button
                    type="button"
                    onClick={exitDemo}
                    className="rounded-lg bg-cs-gray-light px-4 py-2 text-sm font-bold text-cs-gray-dark/70"
                  >
                    Exit guest preview
                  </button>
                ) : (
                  <button
                    type="button"
                    className="rounded-lg bg-cs-gray-light px-4 py-2 text-sm font-bold text-cs-gray-dark/70"
                  >
                    Delete account
                  </button>
                )}
              </div>
            </div>
          </Section>
        </div>
      </fieldset>
    </>
  );
}
