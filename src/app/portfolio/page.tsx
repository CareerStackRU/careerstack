import type { Metadata } from "next";
import PortfolioView from "@/components/PortfolioView";

export const metadata: Metadata = {
  title: "My Portfolio",
  description:
    "Your CareerStack portfolio — projects, certifications, and the resume bullets you earn. Accounts open at launch; a guest preview is available now.",
};

export default function PortfolioPage() {
  return <PortfolioView />;
}
