"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { buttonClasses } from "./Button";
import { exitDemo, useDemoMode } from "@/lib/demo";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/client";
import {
  CalculatorIcon,
  ChartIcon,
  ChevronRightIcon,
  CloseIcon,
  GearIcon,
  MegaphoneIcon,
  MenuIcon,
  PeopleIcon,
  TruckIcon,
  UserIcon,
} from "./icons";

/**
 * Header, founder requirement: logo top-left, links home, on every page.
 *
 * Founder direction (Nov 30, 2026): the top nav does NOT list individual
 * majors or utility pages. CareerStack has multiple majors, so the header
 * carries one "Majors" picker, the nav form of the homepage carousel,
 * and each major lives on its own page. Pricing / About / Contact live in
 * the footer until they earn a top spot (Pricing returns when payments
 * launch). Accounts arrive in a later chunk; until then the Log In /
 * Sign Up button and My Portfolio point at /login, which explains that
 * accounts open with the Founding Access and offers the join, sending
 * people halfway down /pricing read as broken (founder, Dec 13, 2026).
 */

export const JOIN_HREF = "/login";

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
  {
    // Marketing and Management have in-development pages, so they link
    // like Supply Chain does; the chip still says "Coming soon" because
    // neither track has projects or certifications yet. Finance and
    // Accounting have no pages yet, so they stay unlinked rows.
    name: "Marketing",
    line: "Projects & certifications",
    icon: <MegaphoneIcon className="h-6 w-6" />,
    live: false,
    href: "/marketing" as string | null,
  },
  {
    name: "Management",
    line: "Projects & certifications",
    icon: <PeopleIcon className="h-6 w-6" />,
    live: false,
    href: "/management" as string | null,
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
  return item.href ? (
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

/**
 * Account menu (founder, Nov 30, 2026; trimmed Dec 13, 2026): a
 * hamburger dropdown at the top right holding the student's own pages.
 * Founder direction Dec 13: projects and certifications live INSIDE the
 * portfolio, so the menu carries only two items for now, My Portfolio
 * and Settings. Real accounts arrive in a later chunk; until then My
 * Portfolio leads to the Founding Access signup, where accounts will open.
 */
type AccountItem = { label: string; icon: ReactNode; href: string };

function accountItems(demo: boolean, signedIn: boolean): AccountItem[] {
  return [
    {
      label: "My Portfolio",
      icon: <UserIcon className="h-5 w-5" />,
      // Guest preview and real accounts both have a real portfolio;
      // a signed-out visitor goes to /login first.
      href: demo || signedIn ? "/portfolio" : JOIN_HREF,
    },
    {
      label: "Settings",
      icon: <GearIcon className="h-5 w-5" />,
      href: "/settings",
    },
  ];
}

function AccountRow({
  item,
  onNavigate,
}: {
  item: AccountItem;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cs-light text-cs-blue">
        {item.icon}
      </span>
      <span className="flex-1 text-[15px] font-bold text-cs-navy">
        {item.label}
      </span>
      <ChevronRightIcon className="h-4 w-4 text-cs-bright" />
    </Link>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [majorsOpen, setMajorsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const pathname = usePathname();
  const demo = useDemoMode();
  const live = isSupabaseConfigured();
  const [userName, setUserName] = useState<string | null>(null);

  // Real session state (live mode only). The header listens for
  // sign-in and sign-out so it never shows a stale state.
  useEffect(() => {
    if (!live) return;
    const supabase = createClient();
    const apply = (user: { email?: string; user_metadata?: { full_name?: string } } | null) => {
      setUserName(
        user ? user.user_metadata?.full_name || user.email || "Account" : null,
      );
    };
    supabase.auth.getUser().then(({ data: { user } }) => apply(user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      apply(session?.user ?? null),
    );
    return () => sub.subscription.unsubscribe();
  }, [live]);

  const signedIn = live && userName !== null;
  const items = accountItems(demo, signedIn);

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setAccountOpen(false);
    setMobileOpen(false);
    window.location.href = "/";
  };

  const signOutRow = signedIn ? (
    <button
      type="button"
      onClick={signOut}
      className="mt-1 w-full rounded-xl border-t border-cs-gray-light px-3 pt-3 pb-2 text-left text-[15px] font-bold text-cs-gray-dark/70 transition-colors hover:text-cs-navy"
    >
      Sign out ({userName})
    </button>
  ) : null;

  const exitRow = demo ? (
    <button
      type="button"
      onClick={() => {
        exitDemo();
        setAccountOpen(false);
        setMobileOpen(false);
      }}
      className="mt-1 w-full rounded-xl border-t border-cs-gray-light px-3 pt-3 pb-2 text-left text-[15px] font-bold text-cs-gray-dark/70 transition-colors hover:text-cs-navy"
    >
      Exit guest preview
    </button>
  ) : null;

  // Any navigation closes all menus.
  useEffect(() => {
    setMobileOpen(false);
    setMajorsOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  // Escape closes any open menu (keyboard navigation).
  useEffect(() => {
    if (!mobileOpen && !majorsOpen && !accountOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMajorsOpen(false);
        setAccountOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen, majorsOpen, accountOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-cs-gray-light bg-white backdrop-blur">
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

          {demo ? (
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              aria-expanded={accountOpen}
              className={`${buttonClasses("secondary", "md")} hidden md:inline-flex`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cs-blue text-[11px] font-extrabold text-white">
                G
              </span>
              Guest preview
            </button>
          ) : signedIn ? (
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              aria-expanded={accountOpen}
              className={`${buttonClasses("secondary", "md")} hidden max-w-56 md:inline-flex`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cs-blue text-[11px] font-extrabold text-white">
                {(userName ?? "A").charAt(0).toUpperCase()}
              </span>
              <span className="truncate">{userName}</span>
            </button>
          ) : (
            <Link
              href={JOIN_HREF}
              className={`${buttonClasses("primary", "md")} hidden md:inline-flex`}
            >
              Log In / Sign Up
            </Link>
          )}

          {/* Account hamburger (desktop) */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              aria-expanded={accountOpen}
              aria-haspopup="true"
              aria-label="Account menu"
              className="inline-flex items-center justify-center rounded-lg p-2 text-cs-navy transition-colors hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
            {accountOpen && (
              <>
                <button
                  type="button"
                  aria-hidden="true"
                  tabIndex={-1}
                  onClick={() => setAccountOpen(false)}
                  className="fixed inset-0 z-10 cursor-default"
                />
                <div className="absolute right-0 z-20 mt-2 w-72 rounded-2xl border border-cs-gray-light bg-white p-2 shadow-lg">
                  <p className="px-3 pt-2 pb-1 text-xs font-bold tracking-[0.14em] text-cs-gray-dark/70 uppercase">
                    Your account
                  </p>
                  {items.map((item) => (
                    <AccountRow
                      key={item.label}
                      item={item}
                      onNavigate={() => setAccountOpen(false)}
                    />
                  ))}
                  {exitRow}
                  {signOutRow}
                </div>
              </>
            )}
          </div>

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
          <p className="px-3 pt-1 pb-2 text-xs font-bold tracking-[0.14em] text-cs-gray-dark/70 uppercase">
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
          <p className="px-3 pt-4 pb-2 text-xs font-bold tracking-[0.14em] text-cs-gray-dark/70 uppercase">
            Your account
          </p>
          <div className="flex flex-col">
            {items.map((item) => (
              <AccountRow
                key={item.label}
                item={item}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
            {exitRow}
            {signOutRow}
          </div>
          {!demo && !signedIn && (
            <div className="mt-3 px-3 pb-2">
              <Link
                href={JOIN_HREF}
                onClick={() => setMobileOpen(false)}
                className={`${buttonClasses("primary", "md")} w-full`}
              >
                Log In / Sign Up
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
