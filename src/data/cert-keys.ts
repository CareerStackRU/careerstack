import "server-only";

import { FOUNDATIONS_KEY } from "./foundations-key";
import { FOUNDATIONS_SLUG } from "@/lib/cert";
import { KEY as financeFoundationsKey } from "./certs/finance-foundations-key";
import { KEY as financeL2Key } from "./certs/financial-statement-analysis-and-modeling-key";
import { KEY as financeL3Key } from "./certs/investment-and-portfolio-analysis-key";
import { KEY as accountingFoundationsKey } from "./certs/accounting-foundations-key";
import { KEY as accountingL2Key } from "./certs/financial-reporting-in-depth-key";
import { KEY as accountingL3Key } from "./certs/audit-controls-and-forensic-accounting-key";
import { KEY as marketingFoundationsKey } from "./certs/marketing-foundations-key";
import { KEY as marketingL2Key } from "./certs/digital-marketing-and-analytics-key";
import { KEY as marketingL3Key } from "./certs/brand-strategy-and-campaign-leadership-key";
import { KEY as managementFoundationsKey } from "./certs/management-foundations-key";
import { KEY as managementL2Key } from "./certs/leading-teams-and-people-key";
import { KEY as managementL3Key } from "./certs/strategy-and-operations-management-key";
import { KEY as supplyChainL2Key } from "./certs/inventory-management-key";
import { KEY as supplyChainL3Key } from "./certs/logistics-and-distribution-key";

/**
 * SERVER-ONLY answer keys for every certification with the learning
 * experience built, keyed by cert slug. Never import this from a
 * client component: correct answers and explanations are revealed
 * only by the grading route, after a student submits.
 */
export type CertKey = Record<string, { answer: number; explanation: string }>;

export const CERT_KEYS: Record<string, CertKey> = {
  [FOUNDATIONS_SLUG]: FOUNDATIONS_KEY,
  "finance-foundations": financeFoundationsKey,
  "financial-statement-analysis-and-modeling": financeL2Key,
  "investment-and-portfolio-analysis": financeL3Key,
  "accounting-foundations": accountingFoundationsKey,
  "financial-reporting-in-depth": accountingL2Key,
  "audit-controls-and-forensic-accounting": accountingL3Key,
  "marketing-foundations": marketingFoundationsKey,
  "digital-marketing-and-analytics": marketingL2Key,
  "brand-strategy-and-campaign-leadership": marketingL3Key,
  "management-foundations": managementFoundationsKey,
  "leading-teams-and-people": managementL2Key,
  "strategy-and-operations-management": managementL3Key,
  "inventory-management": supplyChainL2Key,
  "logistics-and-distribution": supplyChainL3Key,
};

export function getCertKey(slug: string): CertKey | undefined {
  return CERT_KEYS[slug];
}
