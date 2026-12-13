import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import SignupForm from "@/components/SignupForm";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create your free CareerStack account during Founding Access. Build projects on real company data and prove it on your resume.",
};

/**
 * Sign Up. Live mode renders the real SignupForm (Supabase, email
 * confirmation, honeypot). Setup mode says plainly that accounts
 * open at launch and routes to the Founding Access claim instead of
 * collecting anything.
 */
export default function SignupPage() {
  const live = isSupabaseConfigured();

  return (
    <div className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        Accounts
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Create your account
      </h1>
      <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/75">
        Free during Founding Access, and free for good if you join
        before public launch.
      </p>

      <Card className="mt-8 p-6 sm:p-7">
        {live ? (
          <>
            <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
              Join CareerStack
            </h2>
            <div className="mt-5">
              <SignupForm />
            </div>
            <p className="mt-5 border-t border-cs-gray-light pt-4 text-center text-sm text-cs-gray-dark/70">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-cs-blue hover:text-cs-navy">
                Log in
              </Link>
            </p>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
              Accounts open at launch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cs-gray-dark/75">
              Sign-ups are not switched on yet. Claim Founding Access
              now and your account is free for good when registration
              opens.
            </p>
            <div className="mt-4">
              <Button href="/pricing#founding-access" size="lg" className="w-full">
                Claim Founding Access, free
              </Button>
            </div>
            <p className="mt-4 text-sm text-cs-gray-dark/70">
              Want a look around first?{" "}
              <Link href="/login" className="font-semibold text-cs-blue hover:text-cs-navy">
                Try the guest preview
              </Link>
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
