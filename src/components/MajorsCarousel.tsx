"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Card from "./Card";
import {
  CalculatorIcon,
  ChartIcon,
  ChevronRightIcon,
  TruckIcon,
} from "./icons";

/**
 * The homepage major picker, from the founder's home sketch: a carousel
 * where students choose which major to explore. Each major gets its OWN
 * page (projects + certifications live there, never on the homepage).
 * Supply Chain is the live launch major and starts in the center slot;
 * Finance and Accounting are honestly badged "Coming soon" and are not
 * links — nothing to click into yet.
 */
const majors = [
  {
    name: "Finance",
    line: "Projects and certifications for finance students are in the works.",
    icon: <ChartIcon className="h-8 w-8" />,
    live: false,
    href: null as string | null,
  },
  {
    name: "Supply Chain",
    line: "The launch major — real-dataset projects and certifications, live now.",
    icon: <TruckIcon className="h-8 w-8" />,
    live: true,
    href: "/supply-chain" as string | null,
  },
  {
    name: "Accounting",
    line: "Projects and certifications for accounting students are in the works.",
    icon: <CalculatorIcon className="h-8 w-8" />,
    live: false,
    href: null as string | null,
  },
];

export default function MajorsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLDivElement>(null);

  // Open with the live major centered, like the sketch's center slot.
  useEffect(() => {
    const track = trackRef.current;
    const live = liveRef.current;
    if (!track || !live) return;
    track.scrollTo({
      left: live.offsetLeft - (track.clientWidth - live.clientWidth) / 2,
    });
  }, []);

  const scrollByPage = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: dir * Math.min(track.clientWidth * 0.85, 430),
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-labelledby="majors-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6"
    >
      <h2
        id="majors-heading"
        className="text-center text-3xl font-extrabold tracking-tight text-cs-navy"
      >
        Pick your major
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-lg text-cs-gray-dark/70">
        CareerStack launches with Supply Chain. More business majors follow —
        each with its own projects and certifications.
      </p>

      <div
        ref={trackRef}
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {majors.map((major) => {
          const card = (
            <Card
              className={`flex h-full flex-col items-center p-6 text-center ${
                major.live ? "shadow-md ring-2 ring-cs-blue" : ""
              }`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cs-light text-cs-blue">
                {major.icon}
              </span>
              <h3 className="mt-3 text-xl font-bold text-cs-navy">
                {major.name}
              </h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cs-gray-dark/70">
                {major.line}
              </p>
              <span
                className={`mt-4 rounded-full px-3 py-1 text-xs font-bold ${
                  major.live
                    ? "bg-cs-blue text-white"
                    : "bg-cs-gray-light text-cs-gray-dark/60"
                }`}
              >
                {major.live ? "Explore the major →" : "Coming soon"}
              </span>
            </Card>
          );
          return (
            <div
              key={major.name}
              ref={major.live ? liveRef : undefined}
              className="w-[80%] shrink-0 snap-center sm:w-[55%] lg:w-[32%]"
            >
              {major.live && major.href ? (
                <Link
                  href={major.href}
                  aria-label="Supply Chain — explore the major"
                  className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
                >
                  {card}
                </Link>
              ) : (
                <div aria-disabled="true" className="h-full">
                  {card}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => scrollByPage(-1)}
          aria-label="Previous major"
          className="inline-flex items-center justify-center rounded-full border border-cs-gray-light bg-white p-2.5 text-cs-navy transition-colors hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
        >
          <ChevronRightIcon className="h-5 w-5 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => scrollByPage(1)}
          aria-label="Next major"
          className="inline-flex items-center justify-center rounded-full border border-cs-gray-light bg-white p-2.5 text-cs-navy transition-colors hover:bg-cs-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
