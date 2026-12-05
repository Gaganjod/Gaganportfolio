"use client";

import React from "react";
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from "@/data/portfolio";

export function MarqueeSection() {
  return (
    <section
      data-section-id="marquee"
      aria-label="Full-Stack Engineering, DSA, and DevOps Themes"
      className="marquee-wrapper relative overflow-hidden border-y border-[#f5f3ee]/10 bg-[#141413] py-14 text-[#f5f3ee] sm:py-20"
    >
      {/* Row 1: Solid monumental grotesk scrolling left */}
      <div className="flex w-max animate-marquee-left items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {MARQUEE_ROW_ONE.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span className="px-6 font-display text-[clamp(2.5rem,6.4vw,5.75rem)] font-extrabold uppercase tracking-[-0.03em] text-[#f5f3ee] transition-colors duration-300 hover:text-[#1f5eff] sm:px-10">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 rotate-45 border border-[#1f5eff] bg-[#1f5eff]/20"
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Hairline center divider */}
      <div className="my-5 h-[1px] w-full bg-[#f5f3ee]/10 sm:my-7" />

      {/* Row 2: Editorial serif + outlined display scrolling right */}
      <div className="flex w-max animate-marquee-right items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {MARQUEE_ROW_TWO.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span
                  className="px-6 font-display text-[clamp(2.1rem,5.2vw,4.5rem)] font-bold uppercase tracking-[-0.03em] text-transparent transition-colors duration-300 hover:text-[#f5f3ee] sm:px-10"
                  style={{ WebkitTextStroke: "1px rgba(245, 243, 238, 0.42)" }}
                >
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="font-serif text-3xl italic text-[#1f5eff]"
                >
                  /
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
