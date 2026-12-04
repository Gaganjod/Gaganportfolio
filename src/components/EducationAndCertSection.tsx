"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATES_ITEMS, EDUCATION_ITEMS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function EducationAndCertSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineLineRef.current,
              start: "top 75%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }

      gsap.from(".edu-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".edu-list",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="education" ref={sectionRef}>
      {/* ============================================================
          EDUCATION ("ACADEMIC FOUNDATION.")
         ============================================================ */}
      <section
        data-section-id="education"
        data-nav-target="education"
        className="border-t border-[#141413]/10 bg-[#ece8df] text-[#141413] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#141413]/14 pb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6e6c66]">
                05 — ACADEMIC TIMELINE
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6.8vw,6.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
                THE
                <span className="block">
                  FOUNDATION<span className="text-[#1f5eff]">.</span>
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#6e6c66]">
              <GraduationCap className="h-4 w-4 text-[#1f5eff]" />
              <span>B.TECH CSE (LOVELY PROFESSIONAL UNIVERSITY)</span>
            </div>
          </div>

          {/* Editorial Vertical Timeline */}
          <div className="edu-list relative mt-16 pl-7 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-[1px] bg-[#141413]/15 sm:left-3"
            />
            <div
              ref={timelineLineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-[2px] origin-top bg-[#1f5eff] sm:left-3"
            />

            <div className="space-y-10">
              {EDUCATION_ITEMS.map((edu) => (
                <article
                  key={edu.id}
                  className="edu-reveal relative border-b border-[#141413]/14 pb-10 last:border-b-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-2.5 h-3 w-3 rounded-full border-2 border-[#1f5eff] bg-[#ece8df] sm:-left-[41px]"
                  />

                  <div className="grid gap-6 lg:grid-cols-12 lg:items-baseline">
                    <div className="lg:col-span-3">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f5eff]">
                        {edu.index} / {edu.status}
                      </span>
                      <p className="mt-1.5 font-mono text-sm tabular-nums text-[#6e6c66]">
                        {edu.period}
                      </p>
                    </div>

                    <div className="lg:col-span-6">
                      <h3 className="font-display text-xl font-extrabold uppercase leading-[1.08] tracking-[-0.02em] sm:text-3xl">
                        {edu.institution}
                      </h3>
                      <p className="mt-2 font-serif text-xl italic text-[#1f5eff]">{edu.degree}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#6e6c66]">
                        <MapPin className="h-3.5 w-3.5 text-[#1f5eff]" />
                        <span>{edu.location}</span>
                      </p>
                    </div>

                    <div className="lg:col-span-3 lg:text-right">
                      <div className="inline-block border border-[#141413]/20 bg-[#f5f3ee] px-4 py-2.5">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6e6c66]">
                          ACADEMIC SCORE
                        </span>
                        <span className="mt-1 block font-mono text-sm font-semibold tabular-nums text-[#141413]">
                          {edu.highlight}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          VERIFIED CERTIFICATES ("CREDENTIALS & CERTIFICATIONS.")
         ============================================================ */}
      <section
        id="certifications"
        data-section-id="certifications"
        data-nav-target="education"
        className="bg-[#f5f3ee] text-[#141413] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#141413]/12 pb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6e6c66]">
                06 — TECHNICAL CERTIFICATIONS
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.5rem,6.5vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
                VERIFIED
                <span className="block">
                  CREDENTIALS<span className="text-[#1f5eff]">.</span>
                </span>
              </h2>
            </div>

            <div className="max-w-md border border-[#141413]/15 bg-[#ece8df] px-4 py-3">
              <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#141413]">
                <Award className="h-3.5 w-3.5 text-[#1f5eff]" />
                COMPLETED CERTIFICATIONS (4 CREDENTIALS)
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#6e6c66]">
                Earned credentials spanning Oracle Data Platform, C++ &amp; Data Structures, NPTEL
                Cloud Computing, and Responsive Web Design.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {CERTIFICATES_ITEMS.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between border border-[#141413]/15 bg-[#ece8df]/55 p-7 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141413]/12 pb-4 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="text-[#1f5eff]">
                      CERT {cert.index} · {cert.issuer}
                    </span>
                    <span className="rounded-full border border-[#1f5eff]/40 bg-[#1f5eff]/10 px-3 py-1 text-[10px] font-semibold text-[#1f5eff]">
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-[-0.025em] text-[#141413] sm:text-3xl">
                    {cert.title}
                  </h3>

                  <div className="mt-5 border-t border-[#141413]/10 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6e6c66]">
                      CURRICULUM FOCUS
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#141413]/85 sm:text-base">
                      {cert.focus}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#141413]/12 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6e6c66]">
                  <span>Issued by {cert.issuer}</span>
                  <span className="tabular-nums text-[#141413]">{cert.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
