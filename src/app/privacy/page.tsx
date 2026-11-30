import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft privacy policy for CareerStack — what information the platform collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection heading="Where CareerStack stands">
        <p>
          CareerStack is pre-launch. This website is informational: it has no
          user accounts, no sign-up forms, no payment processing, and no
          advertising trackers. Simply browsing this site collects as little
          information as possible.
        </p>
      </LegalSection>

      <LegalSection heading="Information we collect">
        <p>
          <strong>When you contact us.</strong> If you email CareerStack or
          message us on social media, we receive the contact details and
          message content you choose to send, and we use them only to reply
          and to run the conversation you started.
        </p>
        <p>
          <strong>Basic technical logs.</strong> Our hosting provider may
          record standard technical information (such as IP address, browser
          type, and pages visited) to keep the site secure and working.
        </p>
        <p>
          <strong>When accounts launch.</strong> Account registration,
          progress tracking, and payments will collect additional information
          (such as name, email address, and learning progress). This policy
          will be updated to describe that collection in detail before
          accounts open, and no account data will be collected under this
          draft.
        </p>
      </LegalSection>

      <LegalSection heading="How we use information">
        <p>
          We use information to operate and secure the website, respond to
          messages, and — after launch — to provide the learning features you
          use. We do not sell personal information, and we do not share it
          with advertisers.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          This site does not set advertising or cross-site tracking cookies.
          If a future feature needs cookies to work (for example, staying
          signed in), this policy will say so before that feature launches.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party services">
        <p>
          The site is hosted by Vercel, and links from this site (for
          example, to Instagram) lead to services with their own privacy
          policies. We are not responsible for the privacy practices of
          third-party sites.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p>
          You can ask what information we hold about you, ask us to correct
          it, or ask us to delete it, by emailing max@careerstack.us. We will
          respond within a reasonable time.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          This draft will change as CareerStack launches. Material changes
          will be posted on this page with a new date before they take
          effect.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
