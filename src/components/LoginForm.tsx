"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3.5 py-2.5 text-[15px] text-cs-gray-dark placeholder:text-cs-gray-dark/40";

/**
 * Real sign-in (accounts chunk). Errors are deliberately generic so
 * the form cannot be used to probe which emails have accounts. After
 * the password check, the server decides whether a 2FA email code is
 * still owed; the client just follows that verdict.
 */
export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const nextPath = () => {
    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") ? next : "/portfolio";
  };

  const routeAfterSignIn = async () => {
    try {
      const res = await fetch("/api/auth/2fa/status");
      const data = await res.json();
      if (data?.required) {
        router.push("/verify-2fa");
        return;
      }
    } catch {
      /* if the check fails, the portfolio gate will catch it */
    }
    router.push(nextPath());
  };

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) routeAfterSignIn();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (signInError) {
      setBusy(false);
      if (/not confirmed/i.test(signInError.message)) {
        setError(
          "Confirm your email first. The confirmation link is in your inbox.",
        );
      } else {
        setError("Email or password is incorrect.");
      }
      return;
    }
    await routeAfterSignIn();
  };

  const forgot = async () => {
    const address = email.trim().toLowerCase();
    if (!address) {
      setError("Enter your email above first, then tap forgot password.");
      return;
    }
    setError(null);
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(address, {
      redirectTo: `${window.location.origin}/auth/callback?next=/settings`,
    });
    setNotice(
      "If an account exists for that email, a password reset link is on its way.",
    );
  };

  return (
    <form onSubmit={submit}>
      <label className="block">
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
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p className="mt-3 rounded-lg bg-cs-light px-3 py-2 text-sm font-semibold text-cs-navy">
          {notice}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="mt-5 w-full rounded-lg bg-cs-blue px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-cs-navy disabled:opacity-50"
      >
        {busy ? "Signing in…" : "Log in"}
      </button>
      <button
        type="button"
        onClick={forgot}
        className="mt-3 w-full text-center text-sm font-semibold text-cs-blue hover:text-cs-navy"
      >
        Forgot password?
      </button>
    </form>
  );
}
