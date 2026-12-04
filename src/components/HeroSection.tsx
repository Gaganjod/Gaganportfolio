"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { SITE_METADATA } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";
import { GitHubIcon } from "./GitHubIcon";
import { LinkedInIcon } from "./LinkedInIcon";
import { HeroVisual } from "./HeroVisual";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current || !visualWrapRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.to(visualWrapRef.current, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      data-section-id="home"
      data-nav-target="home"
      ref={containerRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#0e0e0d] text-[#f5f3ee] flex flex-col justify-between pt-24 pb-8 px-5 sm:px-10 sm:pt-28 sm:pb-10 lg:px-14"
    >
      {/* Subtle architectural hairline coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5f3ee 1px, transparent 1px), linear-gradient(to bottom, #f5f3ee 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* Top Editorial Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f5f3ee]/12 pb-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#1f5eff]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#f5f3ee]/85">
              {SITE_METADATA.heroIntro}
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9b9890]">
            <span>{SITE_METADATA.roleUpper}</span>
            <span className="hidden sm:inline text-[#f5f3ee]/25">/</span>
            <span className="hidden sm:inline">{SITE_METADATA.locationUpper}</span>
          </div>
        </motion.div>
      </div>

      {/* Monumental Display Composition + Interactive Coding Stage */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] py-6 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <div className="lg:col-span-6">
            <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.87] text-[#f5f3ee]">
              <span className="block overflow-hidden pb-1 -mb-1">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[clamp(3.4rem,7.8vw,7.8rem)]"
                >
                  {SITE_METADATA.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-3 -mb-3 pr-2">
                <motion.span
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-1 flex flex-wrap items-baseline gap-x-4 text-[clamp(2.2rem,4.7vw,5rem)] leading-[0.98]"
                >
                  <span>SOFTWARE</span>
                  <span className="inline-block font-serif text-[clamp(1.45rem,2.8vw,2.75rem)] font-normal italic leading-[1.15] tracking-normal text-[#1f5eff] lowercase">
                    — engineer
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-col gap-7 lg:mt-8 lg:max-w-[540px]"
            >
              <p className="text-base leading-relaxed text-[#f5f3ee]/82 sm:text-lg">
                {SITE_METADATA.heroSupporting}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href="#projects"
                  onClick={() => scrollTo("#projects")}
                  cursorLabel="PROJECTS"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#f5f3ee] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#141413] transition-colors duration-300 hover:bg-[#1f5eff] hover:text-[#f5f3ee]"
                >
                  <span>Explore my builds</span>
                  <ArrowDownRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href="#about"
                  onClick={() => scrollTo("#about")}
                  cursorLabel="PROFILE"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f5f3ee]/25 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f5f3ee] transition-colors duration-300 hover:border-[#f5f3ee] hover:bg-[#f5f3ee]/10"
                >
                  <span>About me</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          <div
            ref={visualWrapRef}
            className="relative w-full lg:col-span-6 lg:flex lg:items-center lg:justify-end"
          >
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Bottom Editorial Utility Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#f5f3ee]/12 pt-5"
      >
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <MagneticButton
            href={SITE_METADATA.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel="View Resume on Google Drive"
            cursorLabel="RESUME"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee]/85 transition-colors hover:text-[#1f5eff]"
          >
            <FileText className="h-3.5 w-3.5 text-[#1f5eff]" />
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </MagneticButton>

          <span className="hidden h-3.5 w-[1px] bg-[#f5f3ee]/20 sm:inline-block" />

          <MagneticButton
            href={SITE_METADATA.github}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel="GitHub Profile"
            cursorLabel="GITHUB"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee]/85 transition-colors hover:text-[#1f5eff]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#1f5eff]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </MagneticButton>

          <span className="hidden h-3.5 w-[1px] bg-[#f5f3ee]/20 sm:inline-block" />

          <MagneticButton
            href={SITE_METADATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel="LinkedIn Profile"
            cursorLabel="LINKEDIN"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee]/85 transition-colors hover:text-[#1f5eff]"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-[#1f5eff]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </MagneticButton>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b9890]">
          <span className="sm:hidden">{SITE_METADATA.locationUpper}</span>
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            className="group inline-flex items-center gap-2 text-[#9b9890] transition-colors hover:text-[#f5f3ee]"
          >
            <span>Scroll to profile</span>
            <span className="inline-block h-5 w-[1px] bg-[#1f5eff] transition-transform duration-300 group-hover:scale-y-125" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
