import {
  FOUNDATIONS_ASSESSMENTS,
  FOUNDATIONS_LESSONS,
  type Assessment,
  type Lesson,
} from "./foundations-content";
import { FOUNDATIONS_SLUG } from "@/lib/cert";
import * as financeFoundations from "./certs/finance-foundations";
import * as financeL2 from "./certs/financial-statement-analysis-and-modeling";
import * as financeL3 from "./certs/investment-and-portfolio-analysis";
import * as accountingFoundations from "./certs/accounting-foundations";
import * as accountingL2 from "./certs/financial-reporting-in-depth";
import * as accountingL3 from "./certs/audit-controls-and-forensic-accounting";
import * as marketingFoundations from "./certs/marketing-foundations";
import * as marketingL2 from "./certs/digital-marketing-and-analytics";
import * as marketingL3 from "./certs/brand-strategy-and-campaign-leadership";
import * as managementFoundations from "./certs/management-foundations";
import * as managementL2 from "./certs/leading-teams-and-people";
import * as managementL3 from "./certs/strategy-and-operations-management";
import * as supplyChainL2 from "./certs/inventory-management";
import * as supplyChainL3 from "./certs/logistics-and-distribution";

export type { Assessment, AssessmentQuestion, Lesson } from "./foundations-content";

/**
 * Registry of every certification with the full learning experience
 * built: lessons, timed quizzes, and the final exam. Client-safe:
 * questions carry NO correct answers; the keys live in cert-keys.ts
 * (server-only). A cert whose slug is absent here keeps its catalog
 * detail page until its content lands.
 *
 * basePath is the cert's home URL; lesson, quiz, and final routes
 * hang off it.
 */
export type CertContent = {
  slug: string;
  basePath: string;
  lessons: Lesson[];
  assessments: Assessment[];
};

function cert(
  slug: string,
  basePath: string,
  mod: { LESSONS: Lesson[]; ASSESSMENTS: Assessment[] },
): CertContent {
  return { slug, basePath, lessons: mod.LESSONS, assessments: mod.ASSESSMENTS };
}

export const CERT_CONTENT: Record<string, CertContent> = {
  [FOUNDATIONS_SLUG]: {
    slug: FOUNDATIONS_SLUG,
    basePath: `/supply-chain/certifications/${FOUNDATIONS_SLUG}`,
    lessons: FOUNDATIONS_LESSONS,
    assessments: FOUNDATIONS_ASSESSMENTS,
  },
  "finance-foundations": cert(
    "finance-foundations",
    "/finance/certifications/finance-foundations",
    financeFoundations,
  ),
  "financial-statement-analysis-and-modeling": cert(
    "financial-statement-analysis-and-modeling",
    "/finance/certifications/financial-statement-analysis-and-modeling",
    financeL2,
  ),
  "investment-and-portfolio-analysis": cert(
    "investment-and-portfolio-analysis",
    "/finance/certifications/investment-and-portfolio-analysis",
    financeL3,
  ),
  "accounting-foundations": cert(
    "accounting-foundations",
    "/accounting/certifications/accounting-foundations",
    accountingFoundations,
  ),
  "financial-reporting-in-depth": cert(
    "financial-reporting-in-depth",
    "/accounting/certifications/financial-reporting-in-depth",
    accountingL2,
  ),
  "audit-controls-and-forensic-accounting": cert(
    "audit-controls-and-forensic-accounting",
    "/accounting/certifications/audit-controls-and-forensic-accounting",
    accountingL3,
  ),
  "marketing-foundations": cert(
    "marketing-foundations",
    "/marketing/certifications/marketing-foundations",
    marketingFoundations,
  ),
  "digital-marketing-and-analytics": cert(
    "digital-marketing-and-analytics",
    "/marketing/certifications/digital-marketing-and-analytics",
    marketingL2,
  ),
  "brand-strategy-and-campaign-leadership": cert(
    "brand-strategy-and-campaign-leadership",
    "/marketing/certifications/brand-strategy-and-campaign-leadership",
    marketingL3,
  ),
  "management-foundations": cert(
    "management-foundations",
    "/management/certifications/management-foundations",
    managementFoundations,
  ),
  "leading-teams-and-people": cert(
    "leading-teams-and-people",
    "/management/certifications/leading-teams-and-people",
    managementL2,
  ),
  "strategy-and-operations-management": cert(
    "strategy-and-operations-management",
    "/management/certifications/strategy-and-operations-management",
    managementL3,
  ),
  "inventory-management": cert(
    "inventory-management",
    "/supply-chain/certifications/inventory-management",
    supplyChainL2,
  ),
  "logistics-and-distribution": cert(
    "logistics-and-distribution",
    "/supply-chain/certifications/logistics-and-distribution",
    supplyChainL3,
  ),
};

export function getCertContent(slug: string): CertContent | undefined {
  return CERT_CONTENT[slug];
}

export function getCertAssessment(
  content: CertContent,
  id: string,
): Assessment | undefined {
  return content.assessments.find((a) => a.id === id);
}
