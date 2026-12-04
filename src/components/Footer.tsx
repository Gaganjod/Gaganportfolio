"use client";

import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_METADATA } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { GitHubIcon } from "./GitHubIcon";
import { LinkedInIcon } from "./LinkedInIcon";
import { MagneticButton } from "./MagneticButton";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-[#f5f3ee]/10 bg-[#0b0b0a] text-[#f5f3ee] px-5 pt-16 pb-10 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        {/* Top Metadata & Links Row */}
        <div className="grid gap-8 border-b border-[#f5f3ee]/12 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5f3ee]">
              {SITE_METADATA.name}
            </p>
            <p className="mt-2 font-serif text-xl italic text-[#1f5eff]">
              {SITE_METADATA.role}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#9b9890]">
              {SITE_METADATA.location}
            </p>
          </div>

          <div className="lg:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9b9890]">
              DIRECT CONTACT
            </span>
            <ul className="mt-3 space-y-2 font-mono text-xs">
              <li>
                <a
                  href={`mailto:${SITE_METADATA.email}`}
                  className="text-[#f5f3ee]/85 transition-colors hover:text-[#1f5eff]"
                >
                  {SITE_METADATA.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_METADATA.phoneHref}
                  className="tabular-nums text-[#f5f3ee]/85 transition-colors hover:text-[#1f5eff]"
                >
                  {SITE_METADATA.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9b9890]">
              PROFILES &amp; CODE
            </span>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={SITE_METADATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#f5f3ee]/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_METADATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#f5f3ee]/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex items-start sm:justify-end lg:col-span-2">
            <MagneticButton
              onClick={() => scrollTo("#home")}
              cursorLabel="TOP"
              className="inline-flex items-center gap-2 rounded-full border border-[#f5f3ee]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Bold Closing Typographic Composition */}
        <div className="py-10 sm:py-14 overflow-hidden">
          <p className="select-none text-center font-display text-[clamp(3.2rem,13vw,12rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-[#f5f3ee]/92">
            GAGAN
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f3ee]/12 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b9890]">
          <span>
            © {SITE_METADATA.copyrightYear} {SITE_METADATA.name}. ALL RIGHTS RESERVED.
          </span>
          <span>B.TECH CSE · FULL-STACK &amp; DEVOPS</span>
        </div>
      </div>
    </footer>
  );
}
