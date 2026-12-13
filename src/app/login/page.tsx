import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import GuestPreview from "@/components/GuestPreview";
import LoginForm from "@/components/LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in to your CareerStack account. Join during Founding Access and yours is free for good.",
};

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3.5 py-2.5 text-[15px] text-cs-gray-dark placeholder:text-cs-gray-dark/40";

/**
 * Log In. Two states, one page:
 *   * Setup mode (no Supabase env vars yet): the original honest page.
 *     Accounts are not open, the form is disabled, the guest preview
 *     is offered. Nothing is collected.
 *   * Live mode: the real LoginForm. Password sign-in via Supabase,
 *     then the 2FA step if the account has it on.
 * The branch is decided on the server from env presence, so the
 * switch flips itself the moment the project keys land in Vercel.
 */
export default function LoginPage() {
  const live = isSupabaseConfigured();

  return (
    <div className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        Accounts
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Log in to CareerStack
      </h1>
      <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/75">
        {live
          ? "Welcome back. Your projects, certifications, and portfolio are where you left them."
          : "Accounts aren\u2019t open yet, they open at launch. Join during Founding Access, before public launch, and yours is free for good. Joining the list is how you claim your account."}
      </p>

      <Card className="mt-8 p-6 sm:p-7">
        <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
          Welcome back
        </h2>

        {live ? (
          <div className="mt-5">
            <LoginForm />
            <div className="mt-6 border-t border-cs-gray-light pt-5 text-center">
              <p className="text-sm leading-relaxed text-cs-gray-dark/70">
                New to CareerStack? Accounts are free during Founding
                Access.
              </p>
              <div className="mt-3">
                <Button href="/signup" size="lg" className="w-full">
                  Create your free account
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <fieldset disabled className="mt-5 opacity-60">
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Email
                </span>
                <input
                  type="email"
                  className={inputClasses}
                  placeholder="you@school.edu"
                  autoComplete="email"
                />
              </label>
              <label className="mt-4 block">
                <span className="mb-1 block text-sm font-semibold text-cs-navy">
                  Password
                </span>
                <input
                  type="password"
                  className={inputClasses}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </label>
              <button
                type="button"
                className="mt-5 w-full rounded-lg bg-cs-light px-4 py-2.5 text-sm font-bold text-cs-blue"
              >
                Log in
              </button>
            </fieldset>

            <div className="mt-6 border-t border-cs-gray-light pt-5 text-center">
              <p className="text-sm leading-relaxed text-cs-gray-dark/70">
                Don&rsquo;t have an account yet? Nobody does, claim yours
                before launch.
              </p>
              <div className="mt-3">
                <Button href="/pricing#founding-access" size="lg" className="w-full">
                  Claim Founding Access, free
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

      {!live && <GuestPreview />}

      <p className="mt-5 text-center text-sm leading-relaxed text-cs-gray-dark/70">
        CareerStack will never ask for your password by email, DM, or
        anywhere except this page. If someone does, it isn&rsquo;t us.
        New here?{" "}
        <Link href="/signup" className="font-semibold text-cs-blue hover:text-cs-navy">
          Create an account
        </Link>
        .
      </p>
    </div>
  );
}
