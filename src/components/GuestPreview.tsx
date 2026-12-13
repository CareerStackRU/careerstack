"use client";

import { useRouter } from "next/navigation";
import Button from "./Button";
import Card from "./Card";
import { enterDemo, exitDemo, useDemoMode } from "@/lib/demo";

/**
 * Guest preview entry on /login (founder, Dec 13, 2026). One click
 * flips this device into demo mode so Max can walk the logged-in
 * experience; the card is explicit that it is a preview, not an
 * account, and that it comes out before real accounts launch.
 */
export default function GuestPreview() {
  const demo = useDemoMode();
  const router = useRouter();

  if (demo) {
    return (
      <Card className="mt-6 border-cs-blue p-6 text-center ring-1 ring-cs-blue sm:p-7">
        <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
          You&rsquo;re in the guest preview
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cs-gray-dark/75">
          Look around as a logged-in student — My Portfolio and most of
          Settings actually work, saved on this device only.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          <Button href="/portfolio" size="lg" className="w-full">
            Go to My Portfolio
          </Button>
          <button
            type="button"
            onClick={exitDemo}
            className="text-sm font-bold text-cs-gray-dark/70 hover:text-cs-navy"
          >
            Exit guest preview
          </button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="mt-6 p-6 text-center sm:p-7">
      <h2 className="text-lg font-extrabold tracking-tight text-cs-navy">
        Just want to look around?
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-cs-gray-dark/75">
        Enter the guest preview to see the logged-in experience — My
        Portfolio, unlocked settings, the works. It&rsquo;s a demo on
        this device only, not an account, and it comes out before real
        accounts launch.
      </p>
      <div className="mt-4">
        <Button
          size="lg"
          className="w-full"
          onClick={() => {
            enterDemo();
            router.push("/portfolio");
          }}
        >
          Enter guest preview
        </Button>
      </div>
    </Card>
  );
}
