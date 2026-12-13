import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "CareerStack's refund policy — nothing is for sale yet; the Founding 100 is free; full refund terms will be published before any charge.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund Policy">
      <LegalSection heading="Today: nothing to refund">
        <p>
          CareerStack sells nothing today. There is no checkout on this
          website, no payment has ever been taken through it, and the
          Founding 100 — the first 100 students — get access free. If anyone
          claiming to be CareerStack asks you to pay today, it is not us:
          email max@careerstack.us.
        </p>
      </LegalSection>

      <LegalSection heading="When paid plans launch">
        <p>
          Before the first paid plan is offered, this page will be updated
          with the complete refund terms — the refund window, how to request
          one, and how long refunds take — and those terms will be shown at
          checkout before any charge. No one will be charged under a price
          or a refund policy they have not seen.
        </p>
        <p>
          Founding 100 members keep their free access regardless of later
          pricing; there will never be anything for them to refund.
        </p>
      </LegalSection>

      <LegalSection heading="No hidden fees">
        <p>
          CareerStack&rsquo;s pricing, when it launches, will state the full
          price on the Pricing page — the planned price is about $5/month —
          with no setup fees, no cancellation fees, and no charges beyond
          the stated price and any tax the law requires, which would be
          shown at checkout.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
