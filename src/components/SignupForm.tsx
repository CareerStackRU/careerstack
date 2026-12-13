"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3.5 py-2.5 text-[15px] text-cs-gray-dark placeholder:text-cs-gray-dark/40";

/**
 * Real sign-up (accounts chunk). Emails are normalized to lowercase
 * before they ever reach the server (audit item #20), passwords need
 * 10+ characters, and a hidden honeypot field silently absorbs bot
 * submissions. Supabase sends the confirmation email from
 * max@careerstack.us once SMTP is configured in the project.
 */
export default function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Bots fill every field, including the invisible one. Pretend
    // success and drop the submission on the floor.
    if (website) {
      setSent(true);
      return;
    }
    if (password.length < 10) {
      setError("Use at least 10 characters for your password.");
      return;
    }
    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }

    setBusy(true);
    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: { full_name: name.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setBusy(false);

    if (signUpError) {
      if (/already/i.test(signUpError.message)) {
        setError("An account with this email already exists. Try logging in.");
      } else {
        setError("Sign-up did not go through. Check the details and try again.");
      }
      return;
    }
    // If the project does not require email confirmation, a session
    // comes straight back and the student is already in.
    if (data.session) {
      router.push("/portfolio");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="text-center">
        <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
          Check your email
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cs-gray-dark/75">
          We sent a confirmation link to{" "}
          <strong className="text-cs-navy">{email.trim().toLowerCase()}</strong>.
          Click it and your account is live. The link expires, so do not
          sit on it too long.
        </p>
        <p className="mt-4 text-sm text-cs-gray-dark/70">
          Wrong inbox?{" "}
          <Link href="/login" className="font-semibold text-cs-blue hover:text-cs-navy">
            Back to log in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-cs-navy">
          Full name
        </span>
        <input
          type="text"
          required
          className={inputClasses}
          placeholder="Your name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label className="mt-4 block">
        <span className="mb-1 block text-sm font-semibold text-cs-navy">
          Email
        </span>
        <input
          type="email"
          required
          className={inputClasses}
          placeholder="you@school.edu"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="mt-4 block">
        <span className="mb-1 block text-sm font-semibold text-cs-navy">
          Password
        </span>
        <input
          type="password"
          required
          className={inputClasses}
          placeholder="10+ characters"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <label className="mt-4 block">
        <span className="mb-1 block text-sm font-semibold text-cs-navy">
          Confirm password
        </span>
        <input
          type="password"
          required
          className={inputClasses}
          placeholder="Same password again"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
      </label>
      {/* Honeypot: humans never see or fill this. */}
      <label className="hidden" aria-hidden="true">
        Website
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </label>
      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="mt-5 w-full rounded-lg bg-cs-blue px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-cs-navy disabled:opacity-50"
      >
        {busy ? "Creating your account…" : "Create account"}
      </button>
      <p className="mt-3 text-center text-sm leading-relaxed text-cs-gray-dark/70">
        Free during Founding Access. By creating an account you agree to
        the{" "}
        <Link href="/terms" className="font-semibold text-cs-blue hover:text-cs-navy">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="font-semibold text-cs-blue hover:text-cs-navy">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
