import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";
import GuestPreview from "@/components/GuestPreview";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "CareerStack accounts open at launch. Join during Founding Access and yours is free for good.",
};

const inputClasses =
  "w-full rounded-lg border border-cs-gray-light bg-white px-3.5 py-2.5 text-[15px] text-cs-gray-dark placeholder:text-cs-gray-dark/40";

/**
 * Log In (founder cleanup, Dec 13, 2026). Until now the header's
 * Log In / Sign Up button dumped visitors halfway down the Pricing
 * page, which read as broken. Accounts do not exist yet (they arrive
 * with the Founding Access), so this page says exactly that, shows the
 * login form disabled — the same honest pattern as Settings — and
 * offers the one real action available today: joining the list.
 * No credentials are collected here, and the page says so.
 */
export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        Accounts
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Log in to CareerStack
      </h1>
      <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/75">
        Accounts aren&rsquo;t open yet — they open at launch. Join during
        Founding Access, before public launch, and yours is free for
        good. Joining the list is how you claim your account.
      </p>

      <Card className="mt-8 p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
            Welcome back
          </h2>
          <span className="rounded-full bg-cs-gray-light px-2.5 py-0.5 text-xs font-bold text-cs-gray-dark/70">
            Opens at launch
          </span>
        </div>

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
            Don&rsquo;t have an account yet? Nobody does — claim yours
            before launch.
          </p>
          <div className="mt-3">
            <Button href="/pricing#founding-access" size="lg" className="w-full">
              Claim Founding Access — free
            </Button>
          </div>
        </div>
      </Card>

      <GuestPreview />

      <p className="mt-5 text-center text-sm leading-relaxed text-cs-gray-dark/70">
        CareerStack will never ask for your password by email, DM, or
        anywhere except this page once accounts open. If someone does,
        it isn&rsquo;t us.
      </p>
    </div>
  );
}
