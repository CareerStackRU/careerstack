"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3.5 py-3 text-center text-2xl font-extrabold tracking-[0.4em] text-cs-navy placeholder:text-cs-gray-dark/30";

/**
 * The email-code step (accounts chunk). Used after a password sign-in
 * (purpose "login") and when a student turns 2FA on (purpose
 * "enable"). A code is requested on arrival; resends respect the
 * server's 60-second cooldown and the button counts it down honestly.
 */
export default function VerifyForm() {
  const router = useRouter();
  const [purpose, setPurpose] = useState<"login" | "enable">("login");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const sentOnce = useRef(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("purpose");
    if (p === "enable") setPurpose("enable");
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const send = useCallback(
    async (isResend: boolean) => {
      setError(null);
      const res = await fetch("/api/auth/2fa/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ purpose }),
      });
      if (res.ok) {
        setCooldown(60);
        setNotice(
          isResend
            ? "A new code is on its way. The old one no longer works."
            : "We emailed you a 6-digit code. It expires in 10 minutes.",
        );
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data?.error === "cooldown") {
        setCooldown(60);
        setNotice("A code was just sent. Give it a minute, then check your inbox.");
      } else if (data?.error === "too_many_codes") {
        setError("Too many codes requested. Wait an hour and try again.");
      } else if (data?.error === "not_signed_in") {
        router.push("/login");
      } else {
        setError("The code could not be sent. Try again in a moment.");
      }
    },
    [purpose, router],
  );

  useEffect(() => {
    if (sentOnce.current) return;
    sentOnce.current = true;
    void send(false);
  }, [send]);

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const res = await fetch("/api/auth/2fa/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code.trim(), purpose }),
    });
    setBusy(false);
    if (res.ok) {
      router.push(purpose === "enable" ? "/settings" : "/portfolio");
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (data?.error === "code_expired") {
      setError("That code expired. Request a new one below.");
    } else if (data?.error === "code_locked") {
      setError("Too many wrong tries. Request a new code to start over.");
    } else if (data?.error === "not_signed_in") {
      router.push("/login");
    } else {
      setError("That code is not right. Check the email and try again.");
    }
  };

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <form onSubmit={verify}>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-cs-navy">
          6-digit code
        </span>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required
          className={inputClasses}
          placeholder="••••••"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
        />
      </label>
      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      {notice && !error && (
        <p className="mt-3 rounded-lg bg-cs-light px-3 py-2 text-sm font-semibold text-cs-navy">
          {notice}
        </p>
      )}
      <button
        type="submit"
        disabled={busy || code.length !== 6}
        className="mt-5 w-full rounded-lg bg-cs-blue px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-cs-navy disabled:opacity-50"
      >
        {busy ? "Checking…" : "Verify and continue"}
      </button>
      <div className="mt-3 flex items-center justify-between text-sm">
        <button
          type="button"
          disabled={cooldown > 0}
          onClick={() => void send(true)}
          className="font-semibold text-cs-blue hover:text-cs-navy disabled:text-cs-gray-dark/50"
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
        </button>
        <button
          type="button"
          onClick={signOut}
          className="font-semibold text-cs-gray-dark/70 hover:text-cs-navy"
        >
          Sign out
        </button>
      </div>
    </form>
  );
}
