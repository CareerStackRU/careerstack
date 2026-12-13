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

      <LegalSection heading="We collect as little as possible">
        <p>
          CareerStack is built to not need your data. There are no accounts,
          no sign-up forms, and no analytics on this site today, so there is
          almost nothing to collect. When a feature would need information,
          we will ask only for what that feature requires — and this policy
          will name it before the feature launches.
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
          Your theme and accent choices are stored only on your own device
          (in local storage) so the site looks the way you left it — they
          never leave your browser. The full details are in our{" "}
          <a href="/cookie-policy" className="font-semibold text-cs-blue hover:text-cs-navy">
            Cookie Policy
          </a>
          . If a future feature needs cookies to work (for example, staying
          signed in), this policy will say so before that feature launches.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>
          CareerStack is built for college students and is not directed at
          children under 13. We do not knowingly collect information from
          children under 13; if you believe a child has sent us information,
          email us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection heading="Email and unsubscribe">
        <p>
          CareerStack sends no marketing email today. When launch emails
          begin, every one will carry a working unsubscribe link, and
          unsubscribing will stop future launch emails — no questions, no
          dark patterns. Replying to a message you sent us is not marketing
          and is not affected.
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

      <LegalSection heading="Deleting your data">
        <p>
          To have your information deleted, email{" "}
          <strong>max@careerstack.us</strong> with the subject line{" "}
          <strong>&ldquo;Delete my data.&rdquo;</strong> We will delete what
          we hold about you — today that means any email thread or message
          history with us — and confirm by reply when it is done. When
          accounts launch, deletion will also be available inside Settings,
          and this section will be updated.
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
