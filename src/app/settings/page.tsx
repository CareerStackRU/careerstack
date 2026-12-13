import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import AccentControl from "@/components/AccentControl";
import Card from "@/components/Card";
import SettingsSections from "@/components/SettingsSections";
import ThemeControl from "@/components/ThemeControl";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "CareerStack settings, theme, profile, integrations, security, notifications, and privacy.",
};

/**
 * Settings (founder, Nov 30, 2026). The THEME is live today, saved on
 * this device. Everything else is the agreed layout shown disabled:
 * those settings belong to an account, and accounts open with the
 * Founding Access. Nothing here pretends to save to a server yet.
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
        {isSupabaseConfigured() ? (
          <>
            Your theme and accent color are saved on this device. The
            account sections below are live when you are signed in.
          </>
        ) : (
          <>
            Your theme and accent color work right now and are saved on
            this device. The account sections below activate with real
            accounts, or unlock them right now in the{" "}
            <Link
              href="/login"
              className="font-semibold text-cs-blue underline decoration-cs-blue/40 underline-offset-2 hover:text-cs-navy"
            >
              guest preview
            </Link>
            .
          </>
        )}
      </p>

      <div className="mt-10 flex flex-col gap-6">
        <Section
          title="Appearance"
          description="How CareerStack looks on this device."
          badge="Theme & accent are live"
        >
          <p className="mb-3 text-sm font-bold tracking-wide text-cs-navy">
            Theme
          </p>
          <ThemeControl />
          <div className="mt-6 border-t border-cs-gray-light pt-4">
            <p className="text-sm font-bold tracking-wide text-cs-navy">
              Accent color
            </p>
            <p className="mt-1 mb-3 text-sm text-cs-gray-dark/60">
              Recolors buttons, links, and highlights across the whole site.
              Navy headings and certification gold stay as they are.
            </p>
            <AccentControl />
          </div>
        </Section>

<SettingsSections />
      </div>
    </div>
  );
}
