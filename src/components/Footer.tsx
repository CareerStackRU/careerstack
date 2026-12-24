import Link from "next/link";
import Logo from "./Logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Supply Chain", href: "/supply-chain" },
  { label: "Finance", href: "/finance" },
  { label: "Accounting", href: "/accounting" },
  { label: "Marketing", href: "/marketing" },
  { label: "Management", href: "/management" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
];

/**
 * Only social accounts that actually exist are linked (Chunk 2 honesty
 * pass): Instagram @career_stack is real. LinkedIn, X, and YouTube are
 * planned and get added here when the accounts exist, the Chunk 1
 * placeholders pointed at the platforms' homepages.
 */
const socials = [
  { label: "Instagram", href: "https://www.instagram.com/career_stack/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cs-gray-light bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo withTagline />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cs-gray-dark/70">
            Empowering students with the skills, experience, and confidence to
            build successful careers.
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cs-gray-dark/70">
            CareerStack is a student-built project based in New Brunswick,
            NJ. Contact:{" "}
            <a
              href="mailto:max@careerstack.us"
              className="font-semibold text-cs-blue hover:text-cs-navy"
            >
              max@careerstack.us
            </a>
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-bold tracking-wide text-cs-navy">
            Quick Links
          </h2>
          <ul className="mt-3 space-y-2">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-cs-gray-dark/75 transition-colors hover:text-cs-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-sm font-bold tracking-wide text-cs-navy">
            Legal
          </h2>
          <ul className="mt-3 space-y-2">
            {legal.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-cs-gray-dark/75 transition-colors hover:text-cs-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-wide text-cs-navy">
            Connect With Us
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-lg bg-cs-light px-3 py-1.5 text-sm font-semibold text-cs-blue transition-colors hover:bg-cs-blue hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-cs-gray-dark/70">
            @career_stack, launch updates and founding news.
          </p>
        </div>
      </div>

      <div className="border-t border-cs-gray-light py-5">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-cs-gray-dark/70 sm:flex-row sm:px-6">
          <p>© CareerStack. All rights reserved.</p>
          {/* Founder (Nov 30, 2026): an application link at the very bottom. */}
          <Link
            href="/pricing#founding-access"
            className="font-semibold text-cs-blue transition-colors hover:text-cs-navy"
          >
            Claim Founding Access →
          </Link>
        </div>
      </div>
    </footer>
  );
}
