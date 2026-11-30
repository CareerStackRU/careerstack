import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Card from "@/components/Card";
import ThemeControl from "@/components/ThemeControl";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "CareerStack settings — theme, profile, integrations, security, notifications, and privacy.",
};

/**
 * Settings (founder, Nov 30, 2026). The THEME is live today — saved on
 * this device. Everything else is the agreed layout shown disabled:
 * those settings belong to an account, and accounts open with the
 * Founding 100. Nothing here pretends to save to a server yet.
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
          <span className="rounded-full bg-cs-gray-light px-2.5 py-0.5 text-xs font-bold text-cs-gray-dark/60">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm leading-relaxed text-cs-gray-dark/60">
        {description}
      </p>
      <div className="mt-5">{children}</div>
    </Card>
  );
}

function DisabledToggle({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-semibold text-cs-navy">{label}</p>
        <p className="text-sm text-cs-gray-dark/60">{hint}</p>
      </div>
      <button
        type="button"
        aria-label={label}
        className="relative h-7 w-12 shrink-0 rounded-full bg-cs-gray-light"
      >
        <span className="absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow" />
      </button>
    </div>
  );
}

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3 py-2 text-[15px] text-cs-navy placeholder:text-cs-gray-dark/40";

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        Your account
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Settings
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-cs-gray-dark/75">
        Your theme works right now and is saved on this device. The rest of
        this page activates with your account when the Founding 100 opens —{" "}
        <Link
          href="/pricing#founding-100"
          className="font-semibold text-cs-blue underline decoration-cs-blue/40 underline-offset-2 hover:text-cs-navy"
        >
          join the list
        </Link>{" "}
        to be first in.
      </p>

      <div className="mt-10 flex flex-col gap-6">
        <Section
          title="Appearance"
          description="How CareerStack looks on this device."
          badge="Theme is live"
        >
          <p className="mb-3 text-sm font-bold tracking-wide text-cs-navy">
            Theme
          </p>
          <ThemeControl />
          <div className="mt-6 border-t border-cs-gray-light pt-4">
            <p className="text-sm font-bold tracking-wide text-cs-navy">
              Accent color
            </p>
            <div className="mt-2 flex gap-2" aria-hidden="true">
              {["#1557B0", "#2563EB", "#0B1F3A", "#F5B301", "#16A34A"].map(
                (hex) => (
                  <span
                    key={hex}
                    className="h-8 w-8 rounded-full opacity-40"
                    style={{ backgroundColor: hex }}
                  />
                ),
              )}
            </div>
            <p className="mt-2 text-sm text-cs-gray-dark/50">
              Coming with accounts.
            </p>
          </div>
        </Section>

        <fieldset disabled>
          <div className="flex flex-col gap-6 opacity-60">
            <Section
              title="Profile"
              description="What shows on your portfolio and certificates."
              badge="With accounts"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-cs-navy">
                    Full name
                  </span>
                  <input className={inputClasses} placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-cs-navy">
                    School
                  </span>
                  <input
                    className={inputClasses}
                    placeholder="Rutgers University"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-cs-navy">
                    Major
                  </span>
                  <input
                    className={inputClasses}
                    placeholder="Supply Chain Management"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold text-cs-navy">
                    Graduation year
                  </span>
                  <input className={inputClasses} placeholder="2028" />
                </label>
              </div>
            </Section>

            <Section
              title="Integrations"
              description="Connect CareerStack to the places your career already lives."
              badge="With accounts"
            >
              <div className="flex items-center justify-between gap-4 py-1">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-cs-blue text-base font-extrabold text-white">
                    in
                  </span>
                  <div>
                    <p className="font-semibold text-cs-navy">LinkedIn sync</p>
                    <p className="text-sm text-cs-gray-dark/60">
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
              <p className="mt-3 text-sm text-cs-gray-dark/50">
                Full auto-posting needs LinkedIn&rsquo;s API approval; a
                one-click share may launch first.
              </p>
            </Section>

            <Section
              title="Security"
              description="Keep your account and your work safe."
              badge="With accounts"
            >
              <div className="divide-y divide-cs-gray-light">
                <DisabledToggle
                  label="Two-factor authentication (2FA)"
                  hint="Authenticator app plus backup codes, on top of your password."
                />
                <div className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-semibold text-cs-navy">Password</p>
                    <p className="text-sm text-cs-gray-dark/60">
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

            <Section
              title="Notifications"
              description="Email, only when it is worth your time."
              badge="With accounts"
            >
              <div className="divide-y divide-cs-gray-light">
                <DisabledToggle
                  label="New projects in your major"
                  hint="When a project or certification drops for your track."
                />
                <DisabledToggle
                  label="Progress reminders"
                  hint="A nudge when a roadmap or project sits unfinished."
                />
                <DisabledToggle
                  label="Weekly progress summary"
                  hint="Your week on CareerStack, every Monday."
                />
              </div>
            </Section>

            <Section
              title="Privacy"
              description="You decide who sees your work."
              badge="With accounts"
            >
              <div className="divide-y divide-cs-gray-light">
                <DisabledToggle
                  label="Public portfolio"
                  hint="A shareable link for your resume and LinkedIn. Off means only you can see it."
                />
              </div>
            </Section>

            <Section
              title="Account"
              description="Your plan and your data."
              badge="With accounts"
            >
              <div className="flex flex-col gap-3 text-[15px]">
                <p className="text-cs-gray-dark/75">
                  Plan: <strong className="text-cs-navy">Not joined yet</strong>{" "}
                  — the Founding 100 is free for the first 100 students.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue"
                  >
                    Export my data
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-cs-gray-light px-4 py-2 text-sm font-bold text-cs-gray-dark/70"
                  >
                    Delete account
                  </button>
                </div>
              </div>
            </Section>
          </div>
        </fieldset>
      </div>
    </div>
  );
}
