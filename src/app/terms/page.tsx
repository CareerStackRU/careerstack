import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Draft terms of service for CareerStack — the rules for using the site and, at launch, the platform.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <LegalSection heading="Agreement">
        <p>
          By using the CareerStack website, you agree to these terms. If you
          do not agree, please do not use the site. CareerStack is currently
          pre-launch: accounts, projects, and certifications become available
          at launch, and these terms will be updated at that time.
        </p>
      </LegalSection>

      <LegalSection heading="Age">
        <p>
          CareerStack is intended for students aged 13 and older, and its
          projects and certifications are designed for college students. If
          you are under 13, please do not use this site or send us
          information.
        </p>
      </LegalSection>

      <LegalSection heading="What CareerStack is">
        <p>
          CareerStack is a learning platform that helps business students
          build portfolio projects and earn certificates issued by
          CareerStack. Projects are educational exercises built from real
          company data drawn from public filings and published reports.
        </p>
        <p>
          CareerStack is not affiliated with, endorsed by, or sponsored by
          Rutgers University, any other school, or any company whose public
          data is used in a project. Completing a CareerStack project does
          not create an employment, internship, or agency relationship with
          any company, and projects must not be represented as work performed
          for those companies.
        </p>
      </LegalSection>

      <LegalSection heading="Certificates">
        <p>
          Certificates are issued by CareerStack to recognize completion of
          its own lessons and assessments. They are not academic credit, are
          not accredited by any accrediting body, and do not guarantee
          employment, interviews, or any particular outcome.
        </p>
      </LegalSection>

      <LegalSection heading="Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Use the site for any unlawful purpose</li>
          <li>
            Misrepresent CareerStack work — for example, presenting a project
            as employment at a company, or a CareerStack certificate as a
            university credential
          </li>
          <li>
            Copy, resell, or redistribute CareerStack datasets, lessons, or
            project materials except as your license allows
          </li>
          <li>
            Attempt to disrupt, overload, or gain unauthorized access to the
            site or its systems
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          The CareerStack name, logo, site design, lessons, and project
          materials belong to CareerStack and may not be reused without
          permission. Work you create in a project — your analysis, writing,
          and portfolio pieces — belongs to you, and you may show it in your
          portfolio and on professional profiles, provided you describe it
          honestly as a CareerStack project.
        </p>
      </LegalSection>

      <LegalSection heading="Pricing and payments">
        <p>
          No products are sold through this website today. Founding 100
          access and any future paid plans will be offered under the pricing
          published on the Pricing page at the time of signup, with payment
          terms and any refund policy stated before purchase. See the{" "}
          <a href="/refund-policy" className="font-semibold text-cs-blue hover:text-cs-navy">
            Refund Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Disclaimers and liability">
        <p>
          The site and its content are provided &ldquo;as is&rdquo; for
          educational purposes, without warranties of any kind. To the extent
          permitted by law, CareerStack is not liable for indirect or
          consequential damages arising from use of the site.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          This draft will change as CareerStack launches. Material changes
          will be posted on this page with a new date before they take
          effect. Continued use of the site after changes take effect means
          you accept the updated terms.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
