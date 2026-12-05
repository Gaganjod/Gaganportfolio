"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function ExpertiseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = SKILL_GROUPS[activeIndex];

  return (
    <section
      id="expertise"
      data-section-id="expertise"
      data-nav-target="expertise"
      className="bg-[#f5f3ee] text-[#141413] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#141413]/12 pb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#6e6c66]">
              03 — TECHNICAL ARSENAL &amp; CAPABILITIES
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6.5vw,6.1rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
              SKILLS &amp;
              <span className="block">
                <span className="font-serif font-normal italic lowercase tracking-tight text-[#1f5eff]">
                  core
                </span>{" "}
                STACK.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-[#6e6c66]">
            Full-stack languages, modern web frameworks, cloud infrastructure, CI/CD DevOps, and
            collaborative software engineering skills.
          </p>
        </div>

        {/* Interactive Typographic Index + Sticky Blueprint */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="divide-y divide-[#141413]/12 border-t border-b border-[#141413]/12 lg:col-span-7">
            {SKILL_GROUPS.map((group, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="INSPECT"
                  className="group w-full py-6 text-left transition-colors duration-300 sm:py-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? "text-[#1f5eff]" : "text-[#6e6c66]"
                        }`}
                      >
                        {group.index}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3
                            className={`font-display text-xl font-bold uppercase tracking-[-0.02em] transition-colors sm:text-3xl ${
                              isActive
                                ? "text-[#141413]"
                                : "text-[#141413]/45 group-hover:text-[#141413]/85"
                            }`}
                          >
                            {group.title}
                          </h3>
                          <span className="rounded-full border border-[#141413]/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6e6c66]">
                            {group.badge}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {group.skills.slice(0, 6).map((s) => (
                            <span
                              key={s.name}
                              className={`rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                                isActive
                                  ? "border-[#1f5eff]/50 bg-[#1f5eff]/10 text-[#141413]"
                                  : "border-[#141413]/14 text-[#6e6c66]"
                              }`}
                            >
                              {s.name}
                              {s.note ? ` · ${s.note}` : ""}
                            </span>
                          ))}
                          {group.skills.length > 6 && (
                            <span className="rounded-full border border-[#141413]/14 px-3 py-1 font-mono text-[11px] text-[#1f5eff]">
                              +{group.skills.length - 6} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      className={`mt-2 h-5 w-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#1f5eff] opacity-100"
                          : "-translate-x-2 text-[#6e6c66] opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Architectural Focus Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 border border-[#141413]/15 bg-[#ece8df] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-[#141413]/14 pb-4 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#1f5eff]">{activeGroup.badge}</span>
                <span className="tabular-nums text-[#6e6c66]">
                  STACK {activeGroup.index} / 0{SKILL_GROUPS.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 space-y-6"
                >
                  <div>
                    <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-[#141413] sm:text-3xl">
                      {activeGroup.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#141413]/80 sm:text-base">
                      {activeGroup.statement}
                    </p>
                  </div>

                  {/* Full Skills Inventory for Selected Group */}
                  <div className="border-t border-[#141413]/12 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6e6c66]">
                      VERIFIED TECHNOLOGIES ({activeGroup.skills.length})
                    </span>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {activeGroup.skills.map((s) => (
                        <span
                          key={s.name}
                          className="border border-[#141413]/14 bg-[#f5f3ee] px-2.5 py-1 font-mono text-[11px] text-[#141413]"
                        >
                          {s.name}
                          {s.note ? (
                            <span className="ml-1 text-[#1f5eff]">({s.note})</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Engineering Architecture Application */}
                  <div className="space-y-4 border-t border-[#141413]/12 pt-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6e6c66]">
                        APPLIED ENGINEERING WORKFLOW
                      </span>
                      <ul className="mt-2 space-y-2">
                        {activeGroup.blueprint.methodology.map((step) => (
                          <li
                            key={step}
                            className="flex items-center gap-3 font-mono text-xs text-[#141413]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f5eff]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#1f5eff]/40 bg-[#f5f3ee] p-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1f5eff]">
                        SYSTEM OUTCOME
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#141413]">
                        {activeGroup.blueprint.output}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
