"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { buttonClasses } from "./Button";
import { CloseIcon, MenuIcon } from "./icons";

/**
 * Header — founder requirement: logo top-left, links home, on every page.
 *
 * Desktop shows an inline top nav (a partner call carried from Chunk 1:
 * hiding the product behind a hamburger on desktop hurts discoverability).
 * Chunk 2 wired the nav to the real public routes. The Chunk 1 "Account"
 * dropdown was removed: its destinations (account, billing, help, news)
 * do not exist yet, and dead links on a live site break trust. Accounts
 * arrive in a later chunk; until then the Log In / Sign Up button points
 * at the Founding 100 section of /pricing, honestly labeled by context.
 */

const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Supply Chain", href: "/supply-chain" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Accounts launch in a later chunk — this is where joining happens until then. */
export const JOIN_HREF = "/pricing#founding-100";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cs-gray-light bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        {/* Desktop inline nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2 text-[15px] font-semibold text-cs-navy transition-colors hover:bg-cs-light hover:text-cs-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-cs-gray-light bg-white px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col">
            {primaryNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-[15px] font-semibold text-cs-navy transition-colors hover:bg-cs-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 px-3 pb-2">
              <Link
                href={JOIN_HREF}
                onClick={() => setMobileOpen(false)}
                className={`${buttonClasses("primary", "md")} w-full`}
              >
                Log In / Sign Up
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
