import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "CareerStack's cookie policy, no tracking cookies and no advertising cookies; sign-in cookies plus on-device display preferences.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy">
      <LegalSection heading="The short version">
        <p>
          CareerStack does not use cookies for advertising, analytics, or
          cross-site tracking, and it does not run any third-party trackers.
          There is nothing here following you around the internet.
        </p>
      </LegalSection>

      <LegalSection heading="What is stored on your device">
        <p>
          Two display preferences, stored in your browser&rsquo;s local
          storage (not in cookies sent to a server):
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong>Theme</strong>, light, dark, or system, from the Settings
            page.
          </li>
          <li>
            <strong>Accent color</strong>, the color choice from the Settings
            page.
          </li>
          <li>
            <strong>Notice dismissal</strong>, a flag recording that you
            closed the storage notice, so it does not reappear.
          </li>
        </ul>
        <p>
          These values never leave your device, are never sent to
          CareerStack, and exist only so the site looks the way you left it.
          Clearing your browser storage removes them completely.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies used for sign-in">
        <p>
          Two cookies exist only so signing in works:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong>Sign-in session</strong>, keeps you signed in between
            visits, so you do not have to enter your password on every page.
          </li>
          <li>
            <strong>Two-factor pass</strong>, if you turn on two-factor
            authentication, this remembers that you entered a code for up
            to twelve hours on that browser, so you are not asked for a
            code on every visit.
          </li>
        </ul>
        <p>
          Signing out, or letting the pass expire, ends them. Neither
          cookie is used to track you across other sites.
        </p>
      </LegalSection>

      <LegalSection heading="Hosting">
        <p>
          The site is hosted by Vercel, which may process standard technical
          logs (such as IP address and browser type) to serve and secure the
          site. Vercel&rsquo;s handling of that data is covered by its own
          privacy policy.
        </p>
      </LegalSection>

      <LegalSection heading="If this changes">
        <p>
          If a future feature genuinely needs cookies beyond the sign-in
          cookies above, this page and the Privacy Policy will be updated,
          and the site will ask for your consent, before that feature
          launches.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
