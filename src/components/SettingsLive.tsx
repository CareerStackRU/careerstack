"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Card from "./Card";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/lib/auth";

/**
 * The REAL Settings sections, shown when accounts are live and the
 * student is signed in (SettingsSections swaps to this). Everything
 * here reads and writes the student's own profile row; Row Level
 * Security in the database is what makes "own row only" true, not
 * this component. Security is honest: turning 2FA on requires
 * proving control of the account email with a code first.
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
          <span className="rounded-full bg-cs-light px-2.5 py-0.5 text-xs font-bold text-cs-blue">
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
  description,
  value,
  onChange,
}: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-[15px] font-bold text-cs-navy">{label}</p>
        <p className="mt-0.5 text-sm text-cs-gray-dark/70">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${value ? "bg-cs-blue" : "bg-cs-gray-light"}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${value ? "left-[22px]" : "left-0.5"}`}
        />
      </button>
    </div>
  );
}

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3.5 py-2.5 text-[15px] text-cs-gray-dark placeholder:text-cs-gray-dark/70";

export default function SettingsLive() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saved, setSaved] = useState(false);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [pwMsg, setPwMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteMsg, setDeleteMsg] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      const { data } = await supabase
        .from("profiles")
        .select(
          "id, email, full_name, school, major, grad_year, phone, twofa_enabled, notification_prefs, public_portfolio",
        )
        .eq("id", user.id)
        .single();
      if (data) setProfile(data as Profile);
    });
  }, []);

  if (!profile) {
    return (
      <Card className="p-6 sm:p-8">
        <p className="text-[15px] text-cs-gray-dark/70">
          Loading your account settings…
        </p>
      </Card>
    );
  }

  const supabase = createClient();

  const saveProfile = async (patch: Partial<Profile>) => {
    const next = { ...profile, ...patch };
    setProfile(next);
    await supabase.from("profiles").update(patch).eq("id", profile.id);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const changePassword = async () => {
    setPwMsg(null);
    if (pw.length < 10) {
      setPwMsg("Use at least 10 characters.");
      return;
    }
    if (pw !== pw2) {
      setPwMsg("The two passwords do not match.");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: pw });
    setPwMsg(
      error
        ? "Password change did not go through. Try again."
        : "Password updated.",
    );
    if (!error) {
      setPw("");
      setPw2("");
    }
  };

  const disableTwofa = async () => {
    await saveProfile({ twofa_enabled: false });
  };

  const exportData = async () => {
    const { data: progress } = await supabase
      .from("progress")
      .select("item_type, item_slug, status, started_at, completed_at")
      .eq("user_id", profile.id);
    const payload = {
      exportedAt: new Date().toISOString(),
      profile,
      progress: progress ?? [],
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "careerstack-my-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteAccount = async () => {
    setDeleteMsg(null);
    const res = await fetch("/api/auth/delete-account", { method: "POST" });
    if (res.ok) {
      await supabase.auth.signOut();
      router.push("/");
      return;
    }
    const data = await res.json().catch(() => ({}));
    setDeleteMsg(
      data?.error === "2fa_required"
        ? "Verify with your email code first, then delete."
        : "Deletion did not go through. Email max@careerstack.us and we will remove your data manually.",
    );
  };

  const prefs = profile.notification_prefs;

  return (
    <>
      <Section
        title="Profile"
        description="How you appear on your portfolio. Saved to your account."
        badge={saved ? "Saved" : "Live"}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-cs-navy">Full name</span>
            <input className={inputClasses} value={profile.full_name}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              onBlur={() => saveProfile({ full_name: profile.full_name })} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-cs-navy">Email</span>
            <input className={inputClasses} value={profile.email} disabled />
            <span className="mt-1 block text-xs text-cs-gray-dark/70">
              Sign-in codes and notifications go here.
            </span>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-cs-navy">School</span>
            <input className={inputClasses} value={profile.school} placeholder="Rutgers University"
              onChange={(e) => setProfile({ ...profile, school: e.target.value })}
              onBlur={() => saveProfile({ school: profile.school })} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-cs-navy">Major</span>
            <input className={inputClasses} value={profile.major} placeholder="Supply Chain Management"
              onChange={(e) => setProfile({ ...profile, major: e.target.value })}
              onBlur={() => saveProfile({ major: profile.major })} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-cs-navy">Graduation year</span>
            <input className={inputClasses} value={profile.grad_year} placeholder="2028"
              onChange={(e) => setProfile({ ...profile, grad_year: e.target.value })}
              onBlur={() => saveProfile({ grad_year: profile.grad_year })} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-cs-navy">Phone (optional)</span>
            <input className={inputClasses} value={profile.phone} placeholder="Only for text notifications"
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              onBlur={() => saveProfile({ phone: profile.phone })} />
          </label>
        </div>
      </Section>

      <Section
        title="Notifications"
        description="What we email you about. Nothing else, ever."
      >
        <div className="flex flex-col gap-5">
          <Toggle label="New projects" description="When a project in your major launches."
            value={prefs.newProjects}
            onChange={(v) => saveProfile({ notification_prefs: { ...prefs, newProjects: v } })} />
          <Toggle label="Deadline reminders" description="A nudge before something you started is due."
            value={prefs.reminders}
            onChange={(v) => saveProfile({ notification_prefs: { ...prefs, reminders: v } })} />
          <Toggle label="Weekly summary" description="Your progress, once a week."
            value={prefs.weeklySummary}
            onChange={(v) => saveProfile({ notification_prefs: { ...prefs, weeklySummary: v } })} />
        </div>
      </Section>

      <Section
        title="Privacy"
        description="You control what the world sees."
      >
        <Toggle label="Public portfolio" description="Anyone with the link can view your portfolio page."
          value={profile.public_portfolio}
          onChange={(v) => saveProfile({ public_portfolio: v })} />
      </Section>

      <Section
        title="Security"
        description="Your password is stored hashed by our auth provider. We never see it and never email it."
        badge="Live"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[15px] font-bold text-cs-navy">
                Two-factor authentication (email code)
              </p>
              <p className="mt-0.5 text-sm text-cs-gray-dark/70">
                {profile.twofa_enabled
                  ? "On. Signing in takes a password plus a code from your email."
                  : "Off. Turn it on and signing in also needs a code from your email."}
              </p>
            </div>
            {profile.twofa_enabled ? (
              <button type="button" onClick={disableTwofa}
                className="rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue hover:text-cs-navy">
                Turn off
              </button>
            ) : (
              <Link href="/verify-2fa?purpose=enable"
                className="rounded-lg bg-cs-blue px-4 py-2 text-sm font-bold text-white hover:bg-cs-navy">
                Turn on with email code
              </Link>
            )}
          </div>
          <div className="border-t border-cs-gray-light pt-5">
            <p className="text-[15px] font-bold text-cs-navy">Change password</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input type="password" className={inputClasses} placeholder="New password (10+ characters)"
                autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <input type="password" className={inputClasses} placeholder="Confirm new password"
                autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
            </div>
            {pwMsg && <p className="mt-2 text-sm font-semibold text-cs-navy">{pwMsg}</p>}
            <button type="button" onClick={changePassword}
              className="mt-3 rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue hover:text-cs-navy">
              Update password
            </button>
          </div>
        </div>
      </Section>

      <Section
        title="Integrations"
        description="Connect CareerStack to the tools you already use."
        badge="Not ready yet"
      >
        <p className="text-[15px] text-cs-gray-dark/70">
          LinkedIn sharing is in the works. Nothing is connected, and
          nothing posts anywhere on your behalf today.
        </p>
      </Section>

      <Section
        title="Account"
        description="Your plan, your data, your call."
      >
        <p className="text-[15px] text-cs-gray-dark/75">
          Plan: <strong className="text-cs-navy">Founding Access</strong> ·
          free until public launch, and yours stays free for good.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={exportData}
            className="rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue hover:text-cs-navy">
            Download my data (JSON)
          </button>
          {!confirmDelete ? (
            <button type="button" onClick={() => setConfirmDelete(true)}
              className="rounded-lg bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100">
              Delete my account
            </button>
          ) : (
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-red-700">
                This deletes your account, profile, and progress. Sure?
              </span>
              <button type="button" onClick={deleteAccount}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700">
                Yes, delete everything
              </button>
              <button type="button" onClick={() => setConfirmDelete(false)}
                className="rounded-lg bg-cs-light px-4 py-2 text-sm font-bold text-cs-blue">
                Keep my account
              </button>
            </span>
          )}
        </div>
        {deleteMsg && (
          <p className="mt-3 text-sm font-semibold text-red-700">{deleteMsg}</p>
        )}
      </Section>
    </>
  );
}
