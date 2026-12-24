import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft privacy policy for CareerStack, what information the platform collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection heading="Where CareerStack stands">
        <p>
          CareerStack is a working learning platform. Students create
          accounts, work through projects and certificates, take timed
          quizzes and final exams, and track their progress in a portfolio.
          This policy describes, in plain language, what information that
          involves and how it is used.
        </p>
      </LegalSection>

      <LegalSection heading="Information we collect">
        <p>
          <strong>Account information.</strong> When you sign up, we store
          your email address. Your password is handled by our sign-in
          provider and stored only as a scrambled hash; CareerStack never
          sees or stores your actual password.
        </p>
        <p>
          <strong>Profile details you choose to add.</strong> Your name,
          school, major, and graduation year, an optional phone number,
          your notification preferences, and whether you make your
          portfolio public. You can change these in Settings.
        </p>
        <p>
          <strong>Learning records.</strong> The projects and certificates
          you start, your step by step progress through each certificate,
          and your quiz and final exam attempts and scores. These records
          are what power your progress map and your portfolio.
        </p>
        <p>
          <strong>Two-factor sign-in.</strong> If you turn on two-factor
          authentication, we email you a six digit code when you sign in.
          Only a scrambled hash of each code is stored, never the digits
          themselves, and each code expires after ten minutes and works
          once.
        </p>
        <p>
          <strong>When you contact us.</strong> If you email CareerStack or
          message us on social media, we receive the contact details and
          message content you choose to send, and we use them only to reply
          and to run the conversation you started.
        </p>
        <p>
          <strong>Basic technical logs.</strong> Our hosting provider may
          record standard technical information (such as IP address,
          browser type, and pages visited) to keep the site secure and
          working.
        </p>
      </LegalSection>

      <LegalSection heading="What we do not collect">
        <p>
          CareerStack sells nothing today, so we collect no payment
          information of any kind. There are no advertising trackers and no
          analytics trackers on this site. When a feature would need
          information, we ask only for what that feature requires, and this
          policy names it.
        </p>
      </LegalSection>

      <LegalSection heading="How we use information">
        <p>
          We use information to run your account, save your progress, grade
          your assessments, send account email, respond to messages, and
          keep the site secure. We do not sell personal information, and we
          do not share it with advertisers.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies and local storage">
        <p>
          Staying signed in uses a cookie, and if two-factor authentication
          is on, a second cookie remembers that you verified for up to
          twelve hours on that browser. These cookies exist only so sign-in
          works; this site sets no advertising or cross-site tracking
          cookies. Your theme and accent choices are stored only on your
          own device, in local storage, so the site looks the way you left
          it; they never leave your browser. The full details are in our{" "}
          <a href="/cookie-policy" className="font-semibold text-cs-blue hover:text-cs-navy">
            Cookie Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Email">
        <p>
          Account email, such as signup confirmations, two-factor codes,
          and password resets, is sent from max@careerstack.us. Optional
          notifications follow the preferences you set in Settings. If you
          email us, replying to your message is not marketing and is not
          affected by notification preferences.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party services">
        <p>
          A few services process information on our behalf. Supabase runs
          our database and sign-in system. Vercel hosts the website.
          Google Workspace sends our email. Each of these services handles
          information under its own privacy policy. Links from this site
          (for example, to Instagram) lead to services with their own
          privacy policies, and we are not responsible for the privacy
          practices of third-party sites.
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

      <LegalSection heading="Your choices">
        <p>
          You can ask what information we hold about you, ask us to correct
          it, or ask us to delete it, by emailing max@careerstack.us. We
          will respond within a reasonable time.
        </p>
      </LegalSection>

      <LegalSection heading="Deleting your data">
        <p>
          You can delete your account in Settings. Deleting your account
          removes your profile and your progress, including your learning
          records. If two-factor authentication is on, deletion asks for a
          current verification first, so an unlocked laptop left open cannot
          delete an account. You can also email{" "}
          <strong>max@careerstack.us</strong> with the subject line{" "}
          <strong>&ldquo;Delete my data.&rdquo;</strong> and we will delete
          what we hold about you, including any email thread or message
          history with us, and confirm by reply when it is done.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          This draft will change as CareerStack grows. Material changes
          will be posted on this page with a new date before they take
          effect.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
