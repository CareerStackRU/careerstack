"use client";

import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import {
  CalculatorIcon,
  ChartIcon,
  ChevronRightIcon,
  MegaphoneIcon,
  PeopleIcon,
  TruckIcon,
} from "./icons";

/**
 * "Select a major", the homepage carousel from the founder's Nov 30
 * sketch. The centered major is featured: its selling bullets and a
 * Select button. Side majors are smaller peeks with a dim blue
 * "Select" chip; clicking one brings it to the center. All five
 * majors are available (founder, Dec 31, 2026). Each major's projects and
 * certifications live on that major's own page, never on the homepage.
 */
const majors = [
  {
    name: "Finance",
    icon: <ChartIcon className="h-8 w-8" />,
    live: true,
    href: "/finance" as string | null,
    tagline: "Markets, modeling, and valuation",
    bullets: [
      "Hands-on projects built on real company financials",
      "Certifications that prove what you learned",
      "A portfolio you can link on your resume and LinkedIn",
    ],
  },
  {
    name: "Supply Chain",
    icon: <TruckIcon className="h-8 w-8" />,
    live: true,
    href: "/supply-chain" as string | null,
    tagline: "Projects built on real company data",
    bullets: [
      "Hands-on projects built on real company data",
      "Certifications that prove what you learned",
      "A portfolio you can link on your resume and LinkedIn",
    ],
  },
  {
    name: "Accounting",
    icon: <CalculatorIcon className="h-8 w-8" />,
    live: true,
    href: "/accounting" as string | null,
    tagline: "Audit, tax, and financial reporting",
    bullets: [
      "Hands-on projects built on real company filings",
      "Certifications that prove what you learned",
      "A portfolio you can link on your resume and LinkedIn",
    ],
  },
  {
    name: "Marketing",
    icon: <MegaphoneIcon className="h-8 w-8" />,
    live: true,
    href: "/marketing" as string | null,
    tagline: "Brands, campaigns, and customer insight",
    bullets: [
      "Hands-on projects built on real campaign data",
      "Certifications that prove what you learned",
      "A portfolio you can link on your resume and LinkedIn",
    ],
  },
  {
    name: "Management",
    icon: <PeopleIcon className="h-8 w-8" />,
    live: true,
    href: "/management" as string | null,
    tagline: "Leadership, teams, and operations",
    bullets: [
      "Hands-on projects built on real company operations",
      "Certifications that prove what you learned",
      "A portfolio you can link on your resume and LinkedIn",
    ],
  },
];

export default function SelectMajor() {
  // Supply Chain (index 1) starts in the center slot.
  const [center, setCenter] = useState(1);
  const n = majors.length;
  const left = majors[(center + n - 1) % n];
  const right = majors[(center + 1) % n];
  const featured = majors[center];

  const rotate = (dir: 1 | -1) => setCenter((c) => (c + dir + n) % n);

  const sideCard = (major: (typeof majors)[number], side: "left" | "right") => (
    <button
      type="button"
      onClick={() => rotate(side === "left" ? -1 : 1)}
      aria-label={`Bring ${major.name} to the center`}
      className="hidden w-44 shrink-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue sm:block lg:w-52"
    >
      <Card className="flex h-full flex-col items-center justify-center p-5 text-center transition-shadow hover:shadow-md">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cs-light text-cs-blue">
          {major.icon}
        </span>
        <span className="mt-2.5 block text-base font-bold text-cs-navy">
          {major.name}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-cs-gray-dark/70">
          {major.tagline}
        </span>
        <span className="mt-3 rounded-full bg-cs-light px-2.5 py-0.5 text-xs font-bold text-cs-blue">
          Select
        </span>
      </Card>
    </button>
  );

  const arrowButton = (dir: 1 | -1, label: string) => (
    <button
      type="button"
      onClick={() => rotate(dir)}
      aria-label={label}
      className="inline-flex shrink-0 items-center justify-center self-center rounded-full border border-cs-gray-light bg-white p-2.5 text-cs-navy shadow-sm transition-colors hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
    >
      <ChevronRightIcon
        className={`h-5 w-5 ${dir === -1 ? "rotate-180" : ""}`}
      />
    </button>
  );

  return (
    <section
      aria-labelledby="majors-heading"
      className="mx-auto w-full max-w-6xl px-4 sm:px-6"
    >
      <h2
        id="majors-heading"
        className="text-center text-3xl font-extrabold tracking-tight text-cs-navy"
      >
        Select a major
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-lg text-cs-gray-dark/70">
        Every major gets its own projects and certifications. Start with the
        one that matches yours.
      </p>

      <div className="mt-8 flex items-stretch justify-center gap-3 sm:gap-5">
        {arrowButton(-1, "Previous major")}
        {sideCard(left, "left")}

        {/* Featured (center) major */}
        <Card className="w-full max-w-md shrink-0 p-7 text-center shadow-lg ring-2 ring-cs-blue sm:w-80 lg:w-96">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cs-light text-cs-blue">
            {featured.icon}
          </span>
          <h3 className="mt-3 text-2xl font-extrabold text-cs-navy">
            {featured.name}
          </h3>
          <ul className="mx-auto mt-4 flex max-w-xs flex-col gap-2 text-left">
            {featured.bullets.map((b) => (
              <li
                key={b}
                className="flex gap-2 text-[15px] leading-relaxed text-cs-gray-dark/80"
              >
                <span aria-hidden="true" className="font-bold text-cs-blue">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            {featured.live && featured.href ? (
              <Button href={featured.href} size="lg" className="w-full">
                Select
              </Button>
            ) : (
              <span className="inline-block rounded-full bg-cs-gray-light px-4 py-1.5 text-sm font-bold text-cs-gray-dark/70">
                Coming soon
              </span>
            )}
          </div>
        </Card>

        {sideCard(right, "right")}
        {arrowButton(1, "Next major")}
      </div>

      {/* Position dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {majors.map((m, i) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setCenter(i)}
            aria-label={`Show ${m.name}`}
            aria-current={i === center || undefined}
            className={`h-2.5 w-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue ${
              i === center ? "bg-cs-blue" : "bg-cs-gray-light hover:bg-cs-blue/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
