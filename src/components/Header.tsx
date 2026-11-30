"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { buttonClasses } from "./Button";
import {
  CalculatorIcon,
  ChartIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  TruckIcon,
} from "./icons";

/**
 * Header — founder requirement: logo top-left, links home, on every page.
 *
 * Founder direction (Nov 30, 2026): the top nav does NOT list individual
 * majors or utility pages. CareerStack has multiple majors, so the header
 * carries one "Majors" picker — the nav form of the homepage carousel —
 * and each major lives on its own page. Pricing / About / Contact live in
 * the footer until they earn a top spot (Pricing returns when payments
 * launch). Accounts arrive in a later chunk; until then the Log In /
 * Sign Up button points at the Founding 100 section of /pricing.
 */

export const JOIN_HREF = "/pricing#founding-100";

const majorItems = [
  {
    name: "Supply Chain",
    line: "Projects & certifications",
    icon: <TruckIcon className="h-6 w-6" />,
    live: true,
    href: "/supply-chain" as string | null,
  },
  {
    name: "Finance",
    line: "Projects & certifications",
    icon: <ChartIcon className="h-6 w-6" />,
    live: false,
    href: null as string | null,
  },
  {
    name: "Accounting",
    line: "Projects & certifications",
    icon: <CalculatorIcon className="h-6 w-6" />,
    live: false,
    href: null as string | null,
  },
];

function MajorRow({
  item,
  onNavigate,
}: {
  item: (typeof majorItems)[number];
  onNavigate?: () => void;
}) {
  const inner = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue">
        {item.icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold text-cs-navy">
          {item.name}
        </span>
        <span className="block text-sm text-cs-gray-dark/60">{item.line}</span>
      </span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
          item.live
            ? "bg-cs-blue text-white"
            : "bg-cs-gray-light text-cs-gray-dark/60"
        }`}
      >
        {item.live ? "Live now" : "Coming soon"}
      </span>
    </>
  );
  const classes =
    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors";
  return item.live && item.href ? (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`${classes} hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue`}
    >
      {inner}
    </Link>
  ) : (
    <div aria-disabled="true" className={`${classes} opacity-70`}>
      {inner}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [majorsOpen, setMajorsOpen] = useState(false);
  const pathname = usePathname();

  // Any navigation closes both menus.
  useEffect(() => {
    setMobileOpen(false);
    setMajorsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-cs-gray-light bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <div className="flex items-center gap-2">
          {/* Majors picker (desktop) */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setMajorsOpen((v) => !v)}
              aria-expanded={majorsOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[15px] font-semibold text-cs-navy transition-colors hover:bg-cs-light hover:text-cs-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
            >
              Majors
              <ChevronRightIcon
                className={`h-4 w-4 transition-transform ${majorsOpen ? "-rotate-90" : "rotate-90"}`}
              />
            </button>
            {majorsOpen && (
              <>
                <button
                  type="button"
                  aria-hidden="true"
                  tabIndex={-1}
                  onClick={() => setMajorsOpen(false)}
                  className="fixed inset-0 z-10 cursor-default"
                />
                <div className="absolute right-0 z-20 mt-2 w-80 rounded-2xl border border-cs-gray-light bg-white p-2 shadow-lg">
                  {majorItems.map((item) => (
                    <MajorRow
                      key={item.name}
                      item={item}
                      onNavigate={() => setMajorsOpen(false)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <Link
            href={JOIN_HREF}
            className={`${buttonClasses("primary", "md")} hidden md:inline-flex`}
          >
            Log In / Sign Up
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-lg p-2 text-cs-navy transition-colors hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue md:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu: the majors picker + join */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-cs-gray-light bg-white px-4 py-3 md:hidden"
        >
          <p className="px-3 pt-1 pb-2 text-xs font-bold tracking-[0.14em] text-cs-gray-dark/50 uppercase">
            Majors
          </p>
          <div className="flex flex-col">
            {majorItems.map((item) => (
              <MajorRow
                key={item.name}
                item={item}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </div>
          <div className="mt-3 px-3 pb-2">
            <Link
              href={JOIN_HREF}
              onClick={() => setMobileOpen(false)}
              className={`${buttonClasses("primary", "md")} w-full`}
            >
              Log In / Sign Up
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
