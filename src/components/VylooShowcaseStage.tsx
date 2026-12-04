"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, GitBranch, GitCommitHorizontal, RotateCw } from "lucide-react";
import {
  VYLOO_GIT_COMMITS,
  VYLOO_PIPELINE_STAGES,
} from "@/data/vylooShowcase";
import { usePrefersReducedMotion } from "@/lib/useClientMedia";

interface VylooShowcaseStageProps {
  activeTab: number;
  kicker: string;
}

export function VylooShowcaseStage({
  activeTab,
  kicker,
}: VylooShowcaseStageProps) {
  const reducedMotion = usePrefersReducedMotion();

  // Mode 0: Module Pipeline Profiler
  const [optimized, setOptimized] = useState<boolean>(true);
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(1);
  const [traceStep, setTraceStep] = useState<number>(3);
  const [traceSeed, setTraceSeed] = useState<number>(0);

  // Mode 1: Git Workflow & Standards Graph
  const [selectedCommitIdx, setSelectedCommitIdx] = useState<number>(4);
  const [gitSeed, setGitSeed] = useState<number>(0);

  useEffect(() => {
    if (reducedMotion || activeTab !== 0) return;
    const t1 = window.setTimeout(() => setTraceStep(1), 220);
    const t2 = window.setTimeout(() => setTraceStep(2), 460);
    const t3 = window.setTimeout(() => setTraceStep(3), 720);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [traceSeed, optimized, activeTab, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || activeTab !== 1 || gitSeed === 0) return;
    const timers = [1, 2, 3, 4].map((idx) =>
      window.setTimeout(() => setSelectedCommitIdx(idx), idx * 320)
    );
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [gitSeed, activeTab, reducedMotion]);

  const activeTraceStep = reducedMotion ? 3 : traceStep;
  const activeStage =
    VYLOO_PIPELINE_STAGES[selectedStageIdx] ?? VYLOO_PIPELINE_STAGES[0];
  const activeCommit =
    VYLOO_GIT_COMMITS[selectedCommitIdx] ?? VYLOO_GIT_COMMITS[0];

  const handleToggleMode = (nextOptimized: boolean) => {
    setOptimized(nextOptimized);
    setTraceStep(0);
    setTraceSeed((s) => s + 1);
  };

  const handleReplayTrace = () => {
    setTraceStep(0);
    setTraceSeed((s) => s + 1);
  };

  const handleReplayGit = () => {
    setSelectedCommitIdx(0);
    setGitSeed((s) => s + 1);
  };

  return (
    <div
      data-cursor="VYLOO"
      className="exp-clip-frame relative mt-4 flex min-h-[430px] w-full flex-col justify-between overflow-hidden border border-[#141413]/14 bg-[#ece8df] text-[#141413] sm:min-h-[470px] lg:aspect-[4/3]"
    >
      {/* Subtle architectural blueprint drafting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,20,19,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top Editorial HUD Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#141413]/12 bg-[#f5f3ee]/90 px-4 py-3 backdrop-blur-sm sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-[#141413] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f5f3ee]">
            {kicker}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#6e6c66] sm:inline">
            VYLOO // {activeTab === 0 ? "MODULE PROFILER" : "GIT WORKFLOW"}
          </span>
        </div>

        {activeTab === 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-full border border-[#141413]/14 bg-[#ece8df] p-0.5">
              <button
                type="button"
                onClick={() => handleToggleMode(false)}
                data-cursor="DEBUG"
                className={`relative rounded-full px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                  !optimized ? "text-[#f5f3ee]" : "text-[#6e6c66] hover:text-[#141413]"
                }`}
              >
                {!optimized && (
                  <motion.span
                    layoutId="vyloo-opt-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#141413]"
                  />
                )}
                <span className="relative z-10">PRE-DEBUG</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleMode(true)}
                data-cursor="TUNED"
                className={`relative rounded-full px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                  optimized ? "text-[#f5f3ee]" : "text-[#6e6c66] hover:text-[#141413]"
                }`}
              >
                {optimized && (
                  <motion.span
                    layoutId="vyloo-opt-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1f5eff]"
                  />
                )}
                <span className="relative z-10">OPTIMIZED</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleReplayTrace}
              aria-label="Replay real-time module trace"
              data-cursor="TRACE"
              className="inline-flex items-center gap-1 rounded-full border border-[#141413]/18 bg-[#f5f3ee] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#141413] transition-colors hover:border-[#1f5eff] hover:text-[#1f5eff]"
            >
              <RotateCw className="h-2.5 w-2.5" />
              <span>TRACE</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-[#141413]/14 bg-[#f5f3ee] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#141413] sm:inline-flex">
              <GitBranch className="h-3 w-3 text-[#1f5eff]" />
              <span>MAIN · 5 COMMITS</span>
            </span>
            <button
              type="button"
              onClick={handleReplayGit}
              aria-label="Replay Git branch merge sequence"
              data-cursor="REPLAY"
              className="inline-flex items-center gap-1 rounded-full border border-[#141413]/18 bg-[#f5f3ee] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#141413] transition-colors hover:border-[#1f5eff] hover:text-[#1f5eff]"
            >
              <RotateCw className="h-2.5 w-2.5" />
              <span>REPLAY FLOW</span>
            </button>
          </div>
        )}
      </div>

      {/* Interactive Main Canvas Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {activeTab === 0 ? (
            <motion.div
              key="vyloo-pipeline"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 flex-col justify-between gap-4"
            >
              {/* Flow Header & Legend */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6e6c66]">
                <span>CLICK ANY MODULE STAGE TO INSPECT DIAGNOSTICS</span>
                <span className="text-[#1f5eff]">
                  {optimized
                    ? "RUNTIME FLOW: REFACTORED & VERIFIED"
                    : "DIAGNOSIS: PRE-OPTIMIZATION BOTTLENECKS"}
                </span>
              </div>

              {/* 4-Stage Real-Time Pipeline Cards */}
              <div className="relative grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
                {VYLOO_PIPELINE_STAGES.map((stage, idx) => {
                  const isSelected = idx === selectedStageIdx;
                  const isReached = idx <= activeTraceStep;
                  const loadValue = optimized ? stage.afterLoad : stage.beforeLoad;
                  const statusText = optimized
                    ? stage.afterStatus
                    : stage.beforeStatus;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageIdx(idx)}
                      data-cursor="STAGE"
                      className={`group relative flex flex-col justify-between border p-3.5 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-[#1f5eff] bg-[#f5f3ee] shadow-[0_14px_30px_-16px_rgba(31,94,255,0.45)]"
                          : "border-[#141413]/14 bg-[#f5f3ee]/82 hover:border-[#141413]/45"
                      }`}
                    >
                      {/* Top trace connector accent */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[2px] transition-colors duration-300 ${
                          isReached
                            ? optimized
                              ? "bg-[#1f5eff]"
                              : "bg-[#141413]"
                            : "bg-transparent"
                        }`}
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                          <span className="tabular-nums text-[#6e6c66]">
                            {stage.index}
                          </span>
                          <span className="border border-[#141413]/12 bg-[#ece8df] px-1.5 py-0.5 text-[8.5px] text-[#141413]">
                            {stage.stack}
                          </span>
                        </div>

                        <h4 className="mt-2.5 font-display text-sm font-bold tracking-tight text-[#141413]">
                          {stage.name}
                        </h4>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.12em]">
                          <span
                            className={
                              optimized ? "text-[#1f5eff]" : "text-[#9a4e1c]"
                            }
                          >
                            {statusText}
                          </span>
                          <span className="tabular-nums text-[#6e6c66]">
                            {optimized ? "OPTIMAL" : "HIGH LOAD"}
                          </span>
                        </div>

                        {/* Relative execution overhead bar */}
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[#141413]/10">
                          <motion.div
                            initial={false}
                            animate={{ width: `${loadValue}%` }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className={`h-full ${
                              optimized ? "bg-[#1f5eff]" : "bg-[#141413]"
                            }`}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Stage Engineering Diagnostic Card */}
              <div className="border border-[#141413]/14 bg-[#f5f3ee] p-4 shadow-[0_12px_28px_-18px_rgba(20,20,19,0.28)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        optimized ? "text-[#1f5eff]" : "text-[#141413]"
                      }`}
                    />
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141413]">
                      STAGE {activeStage.index} · {activeStage.detailLabel}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                      optimized
                        ? "bg-[#1f5eff]/12 text-[#1f5eff]"
                        : "bg-[#141413]/10 text-[#141413]"
                    }`}
                  >
                    {activeStage.stack} ·{" "}
                    {optimized ? activeStage.afterStatus : activeStage.beforeStatus}
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#141413]/82 sm:text-[13px]">
                  {optimized
                    ? activeStage.afterSummary
                    : activeStage.beforeSummary}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="vyloo-git"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 flex-col justify-between gap-3"
            >
              {/* Interactive SVG Git Branch & Commit Graph */}
              <div className="relative flex-1 border border-[#141413]/12 bg-[#f5f3ee] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#6e6c66]">
                  <span>INTERACTIVE GIT GRAPH · SELECT ANY COMMIT NODE</span>
                  <span className="text-[#1f5eff]">
                    BRANCH: {activeCommit.branch}
                  </span>
                </div>

                <svg
                  viewBox="0 0 620 190"
                  className="mt-1 h-[175px] w-full sm:h-[195px]"
                  role="img"
                  aria-label="Interactive Git commit and branch merge timeline"
                >
                  {/* Branch labels */}
                  <text
                    x="14"
                    y="59"
                    className="fill-[#6e6c66] font-mono text-[9px] uppercase"
                  >
                    feat/
                  </text>
                  <text
                    x="14"
                    y="107"
                    className="fill-[#141413] font-mono text-[9px] font-semibold uppercase"
                  >
                    main
                  </text>
                  <text
                    x="14"
                    y="155"
                    className="fill-[#6e6c66] font-mono text-[9px] uppercase"
                  >
                    fix/
                  </text>

                  {/* Main trunk rail */}
                  <line
                    x1="54"
                    y1="104"
                    x2="576"
                    y2="104"
                    stroke="rgba(20,20,19,0.18)"
                    strokeWidth="2"
                  />

                  {/* Feature branch path from main -> feat -> main */}
                  <path
                    d="M 56 104 C 74 104, 76 56, 96 56 L 318 56 C 364 56, 382 104, 430 104"
                    fill="none"
                    stroke={
                      selectedCommitIdx >= 0 ? "rgba(31,94,255,0.45)" : "rgba(20,20,19,0.2)"
                    }
                    strokeWidth="2"
                  />

                  {/* Fix branch path from main -> fix -> main */}
                  <path
                    d="M 140 104 C 166 104, 174 152, 206 152 L 290 152 C 340 152, 378 104, 430 104"
                    fill="none"
                    stroke={
                      selectedCommitIdx >= 1 ? "rgba(20,20,19,0.45)" : "rgba(20,20,19,0.18)"
                    }
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />

                  {/* Active highlighted trunk completion */}
                  <line
                    x1="430"
                    y1="104"
                    x2="540"
                    y2="104"
                    stroke={selectedCommitIdx >= 4 ? "#1f5eff" : "rgba(20,20,19,0.2)"}
                    strokeWidth="2.5"
                  />

                  {/* Interactive Commit Nodes */}
                  {VYLOO_GIT_COMMITS.map((commit, idx) => {
                    const isSelected = idx === selectedCommitIdx;
                    const isPassed = idx <= selectedCommitIdx;
                    return (
                      <g
                        key={commit.id}
                        onClick={() => setSelectedCommitIdx(idx)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle
                            cx={commit.cx}
                            cy={commit.cy}
                            r="18"
                            fill="rgba(31,94,255,0.15)"
                          />
                        )}
                        <circle
                          cx={commit.cx}
                          cy={commit.cy}
                          r={isSelected ? 11 : 9}
                          fill={
                            isSelected
                              ? "#1f5eff"
                              : isPassed
                                ? "#141413"
                                : "#f5f3ee"
                          }
                          stroke={
                            isSelected
                              ? "#1f5eff"
                              : isPassed
                                ? "#141413"
                                : "rgba(20,20,19,0.35)"
                          }
                          strokeWidth="1.8"
                        />
                        <text
                          x={commit.cx}
                          y={commit.cy + 3}
                          textAnchor="middle"
                          className={`font-mono text-[8.5px] font-semibold ${
                            isSelected || isPassed ? "fill-[#f5f3ee]" : "fill-[#141413]"
                          }`}
                        >
                          0{idx + 1}
                        </text>
                        <text
                          x={commit.cx}
                          y={commit.cy + 24}
                          textAnchor="middle"
                          className={`font-mono text-[8.5px] ${
                            isSelected ? "fill-[#1f5eff] font-semibold" : "fill-[#6e6c66]"
                          }`}
                        >
                          {commit.hash}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Selected Commit Detail Plaque */}
              <div className="border border-[#141413]/14 bg-[#f5f3ee] p-4 shadow-[0_12px_28px_-18px_rgba(20,20,19,0.28)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/10 pb-2.5">
                  <div className="flex items-center gap-2 font-mono text-[10.5px]">
                    <GitCommitHorizontal className="h-3.5 w-3.5 text-[#1f5eff]" />
                    <span className="font-semibold text-[#141413]">
                      {activeCommit.type}: {activeCommit.title}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#1f5eff]/12 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#1f5eff]">
                    {activeCommit.standardGate}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#141413]/82 sm:text-[13px]">
                  {activeCommit.summary}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeCommit.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#141413]/14 bg-[#ece8df] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#141413]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Architectural Metadata Footer */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#141413]/12 bg-[#f5f3ee]/90 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] sm:px-5">
        <span className="text-[#141413]">
          VYLOO TECHNOLOGIES · SOFTWARE ENGINEERING INTERN
        </span>
        <span className="text-[#1f5eff]">C++ · JS · APIS · GIT · MYSQL</span>
      </div>
    </div>
  );
}
