"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Cpu, Layers, Wrench } from "lucide-react";
import { ENGINEERING_PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const project = ENGINEERING_PROJECTS[selectedIndex];

  return (
    <section
      id="projects"
      data-section-id="projects"
      data-nav-target="projects"
      className="bg-[#0e0e0d] text-[#f5f3ee] px-5 py-24 sm:px-10 sm:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#f5f3ee]/14 pb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9b9890]">
              04 — FEATURED SOFTWARE BUILDS
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6.6vw,6.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
              SELECTED
              <span className="block">
                PROJECTS<span className="text-[#1f5eff]">.</span>
              </span>
            </h2>
          </div>

          <div className="max-w-md border border-[#1f5eff]/40 bg-[#161614] px-4 py-3">
            <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1f5eff]">
              <span className="h-2 w-2 rounded-full bg-[#1f5eff]" />
              PRODUCTION FULL-STACK &amp; DEVOPS ARCHITECTURE
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9b9890]">
              End-to-end applications built with React.js, Next.js 15, Node.js, MongoDB, Google
              Places API, Docker, AWS EC2, Terraform, Ansible, Nginx, and GitHub Actions CI/CD.
            </p>
          </div>
        </div>

        {/* Interactive Project Architecture */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Project Selector (4 cols) */}
          <div className="space-y-4 lg:col-span-4">
            {ENGINEERING_PROJECTS.map((proj, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  data-cursor="PROJECT"
                  className={`w-full border p-6 text-left transition-colors duration-300 ${
                    active
                      ? "border-[#1f5eff] bg-[#1f5eff]/12"
                      : "border-[#f5f3ee]/12 bg-[#161614] hover:border-[#f5f3ee]/30"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className={active ? "text-[#1f5eff]" : "text-[#9b9890]"}>
                      PROJECT {proj.index}
                    </span>
                    <span className="tabular-nums text-[#9b9890]">{proj.period}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#f5f3ee] sm:text-2xl">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9b9890]">
                    {proj.status}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.toolsUsed.slice(0, 6).map((tool) => (
                      <span
                        key={tool}
                        className="border border-[#f5f3ee]/14 px-2 py-0.5 font-mono text-[10px] text-[#9b9890]"
                      >
                        {tool}
                      </span>
                    ))}
                    {proj.toolsUsed.length > 6 && (
                      <span className="border border-[#1f5eff]/40 px-2 py-0.5 font-mono text-[10px] text-[#1f5eff]">
                        +{proj.toolsUsed.length - 6} more
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Project Dossier (8 cols) */}
          <div className="border border-[#f5f3ee]/14 bg-[#161614] p-6 sm:p-10 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                <div className="border-b border-[#f5f3ee]/12 pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-[#1f5eff]/50 bg-[#1f5eff]/15 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#1f5eff]">
                      {project.status} · {project.index} / 0{ENGINEERING_PROJECTS.length}
                    </span>
                    <span className="font-mono text-xs tabular-nums uppercase tracking-[0.14em] text-[#9b9890]">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#f5f3ee] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#f5f3ee]/82 sm:text-lg">
                    {project.overview}
                  </p>
                </div>

                {/* Architecture Focus & Problem Context */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="border border-[#f5f3ee]/12 bg-[#0e0e0d] p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1f5eff]">
                      ARCHITECTURE &amp; INTEGRATION
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#f5f3ee]/85">
                      {project.architectureFocus}
                    </p>
                  </div>
                  <div className="border border-[#f5f3ee]/12 bg-[#0e0e0d] p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9890]">
                      ENGINEERING OBJECTIVE
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#f5f3ee]/85">
                      {project.problemStatement}
                    </p>
                  </div>
                </div>

                {/* Implementation Highlights & System Modules */}
                <div className="grid gap-8 border-t border-[#f5f3ee]/12 pt-6 sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9890]">
                      IMPLEMENTATION DETAILS
                    </span>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#f5f3ee]/85"
                        >
                          <span className="font-mono text-xs tabular-nums text-[#1f5eff]">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9890]">
                      <Layers className="h-3.5 w-3.5 text-[#1f5eff]" />
                      ENGINEERED SYSTEM MODULES
                    </span>
                    <ul className="mt-3 space-y-2.5">
                      {project.systemModules.map((mod) => (
                        <li
                          key={mod}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#f5f3ee]/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1f5eff]" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Complete Tech Stack & Deliverables */}
                <div className="grid gap-6 border-t border-[#f5f3ee]/12 pt-6 sm:grid-cols-2">
                  <div>
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9890]">
                      <Wrench className="h-3.5 w-3.5 text-[#1f5eff]" />
                      FULL TECH STACK ({project.toolsUsed.length})
                    </span>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[#f5f3ee]/14 bg-[#0e0e0d] px-2.5 py-1 font-mono text-[11px] text-[#f5f3ee]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border border-[#1f5eff]/35 bg-[#1f5eff]/[0.08] p-5">
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#1f5eff]">
                      <Cpu className="h-3.5 w-3.5" />
                      DELIVERED ARTIFACTS
                    </span>
                    <ul className="mt-2.5 space-y-1.5">
                      {project.deliverables.map((del) => (
                        <li key={del} className="font-mono text-xs text-[#f5f3ee]">
                          • {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
