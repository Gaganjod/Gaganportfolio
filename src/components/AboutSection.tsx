"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { ABOUT_CONTENT, SITE_METADATA } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal-item", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(14% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      if (imgRef.current && frameRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      data-section-id="about"
      data-nav-target="about"
      ref={sectionRef}
      className="relative bg-[#f5f3ee] text-[#141413] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Eyebrow */}
        <div className="about-reveal-item flex flex-wrap items-center justify-between gap-4 border-b border-[#141413]/12 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6e6c66]">
            {ABOUT_CONTENT.eyebrow}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f5eff]">
            FULL-STACK · C++ &amp; DSA · DEVOPS
          </span>
        </div>

        {/* Monumental Editorial Headline */}
        <div className="about-reveal-item mt-10 lg:mt-14">
          <h2 className="font-display text-[clamp(2.8rem,7.8vw,7.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#141413]">
            <span className="block">{ABOUT_CONTENT.headlineTop}</span>
            <span className="mt-1 flex flex-wrap items-baseline gap-x-5">
              <span className="font-serif font-normal italic lowercase tracking-tight text-[#1f5eff]">
                to
              </span>
              <span>{ABOUT_CONTENT.headlineAccent}</span>
            </span>
          </h2>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#6e6c66]">
            {SITE_METADATA.identityLine}
          </p>
        </div>

        {/* Asymmetric Split-Screen Composition */}
        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Plinth + Soft Skills */}
          <div className="space-y-8 lg:col-span-5">
            <figure className="about-reveal-item">
              <div
                ref={frameRef}
                data-cursor="SYSTEMS"
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#ece8df]"
              >
                <Image
                  ref={imgRef}
                  src={ABOUT_CONTENT.imageSrc}
                  alt={ABOUT_CONTENT.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between border-t border-[#141413]/12 pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6e6c66]">
                <span>{ABOUT_CONTENT.imageCaption}</span>
                <span className="tabular-nums text-[#141413]">FIG. 00</span>
              </figcaption>
            </figure>

            {/* Soft Skills from Resume */}
            <div className="about-reveal-item border border-[#141413]/12 bg-[#ece8df]/60 p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6e6c66]">
                SOFT SKILLS &amp; EXECUTION
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {ABOUT_CONTENT.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#141413]/15 bg-[#f5f3ee] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141413]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative + Engineering Highlights */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
            <div className="space-y-8">
              <p className="about-reveal-item font-sans text-2xl font-medium leading-[1.36] tracking-[-0.02em] text-[#141413] sm:text-3xl lg:text-[2.05rem]">
                {ABOUT_CONTENT.paragraphs[0]}
              </p>

              <div className="grid gap-6 border-t border-[#141413]/12 pt-8 sm:grid-cols-2">
                <p className="about-reveal-item text-base leading-[1.7] text-[#141413]/78">
                  {ABOUT_CONTENT.paragraphs[1]}
                </p>
                <p className="about-reveal-item text-base leading-[1.7] text-[#141413]/78">
                  {ABOUT_CONTENT.paragraphs[2]}
                </p>
              </div>

              {/* Verified Resume Highlights */}
              <div className="about-reveal-item border-t border-[#141413]/12 pt-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6e6c66]">
                  CORE ENGINEERING &amp; TECHNICAL HIGHLIGHTS
                </span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ABOUT_CONTENT.coreHighlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#141413]/15 bg-[#ece8df]/70 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#141413]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-reveal-item mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#141413]/12 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#6e6c66]">
                OPEN TO SOFTWARE ENGINEERING INTERNSHIPS &amp; FULL-STACK ROLES
              </span>

              <MagneticButton
                href="#experience"
                onClick={() => scrollTo("#experience")}
                cursorLabel="INTERNSHIP"
                className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#141413] transition-colors hover:text-[#1f5eff]"
              >
                <span>View internship &amp; DSA achievements</span>
                <ArrowDownRight className="h-4 w-4 text-[#1f5eff]" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
