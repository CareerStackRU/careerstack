import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Card from "@/components/Card";
import VerifyForm from "@/components/VerifyForm";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Verify It's You",
  description: "Enter the 6-digit code we emailed you to finish signing in.",
};

/**
 * The 2FA step. Reached after a password sign-in when the account
 * has email codes turned on, or from Settings when turning them on
 * (purpose=enable). In setup mode there is nothing to verify, so it
 * bounces to /login.
 */
export default function VerifyPage() {
  if (!isSupabaseConfigured()) redirect("/login");

  return (
    <div className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        Security check
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Verify it&rsquo;s you
      </h1>
      <p className="mt-3 text-base leading-relaxed text-cs-gray-dark/75">
        Your password checked out. One more step: enter the code we
        emailed to your account address. It keeps your portfolio yours,
        even if a password ever leaks.
      </p>

      <Card className="mt-8 p-6 sm:p-7">
        <VerifyForm />
      </Card>

      <p className="mt-5 text-center text-sm leading-relaxed text-cs-gray-dark/70">
        Codes expire in 10 minutes and work once. Check spam if the
        inbox is empty.
      </p>
    </div>
  );
}
