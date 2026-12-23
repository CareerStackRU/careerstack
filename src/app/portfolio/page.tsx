import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PortfolioView from "@/components/PortfolioView";
import PortfolioLive, { type ProgressRow } from "@/components/PortfolioLive";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { getProfile, twofaGate } from "@/lib/auth";

export const metadata: Metadata = {
  title: "My Portfolio",
  description:
    "Your CareerStack portfolio, projects, certifications, and the resume bullets you earn.",
};

/**
 * My Portfolio. Live mode: a signed-in student sees the real thing,
 * rendered on the server from their own rows (RLS enforces that in
 * the database too). A student who owes a 2FA code is sent to the
 * verify step first. Signed out (or setup mode): the locked view
 * with the guest preview, exactly as before.
 */
export default function PortfolioPage() {
  return (
    <Suspense fallback={<PortfolioView />}>
      <PortfolioContent />
    </Suspense>
  );
}

async function PortfolioContent() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      if ((await twofaGate(user.id)) === "verify") {
        redirect("/verify-2fa");
      }
      const profile = await getProfile(user.id);
      if (profile) {
        const { data: progress } = await supabase
          .from("progress")
          .select("item_type, item_slug, status")
          .eq("user_id", user.id)
          .order("started_at", { ascending: false });
        return (
          <PortfolioLive
            profile={profile}
            progress={(progress as ProgressRow[]) ?? []}
          />
        );
      }
    }
  }
  return <PortfolioView />;
}
