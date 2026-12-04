"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCw, Star } from "lucide-react";
import {
  ALGO_META,
  DSA_PATTERN_TRACKS,
  solveGraphTraversal,
  type AlgoId,
} from "@/data/algoShowcase";
import { usePrefersReducedMotion } from "@/lib/useClientMedia";
import { AlgoGraphCanvas } from "./AlgoGraphCanvas";

interface AlgoShowcaseStageProps {
  activeTab: number;
  kicker: string;
  headline: string;
}

const ALGO_IDS: readonly AlgoId[] = ["dijkstra", "bfs", "dfs"];
const TOTAL_CELLS = Array.from({ length: 200 }, (_, i) => i);

export function AlgoShowcaseStage({
  activeTab,
  kicker,
  headline,
}: AlgoShowcaseStageProps) {
  const reducedMotion = usePrefersReducedMotion();

  // Mode 0: Interactive Shortest-Path Visualizer
  const [algo, setAlgo] = useState<AlgoId>("dijkstra");
  const [targetId, setTargetId] = useState<string>("N10");
  const [replayKey, setReplayKey] = useState<number>(0);

  // Mode 1: Interactive 200+ DSA Pattern Matrix
  const [selectedPatternIdx, setSelectedPatternIdx] = useState<number>(1);

  const traversal = useMemo(
    () => solveGraphTraversal(algo, "N0", targetId),
    [algo, targetId]
  );

  const activePattern = DSA_PATTERN_TRACKS[selectedPatternIdx] ?? DSA_PATTERN_TRACKS[0];

  const handleSelectAlgo = (nextAlgo: AlgoId) => {
    setAlgo(nextAlgo);
    setReplayKey((k) => k + 1);
  };

  const handleSelectTarget = (nodeId: string) => {
    setTargetId(nodeId);
    setReplayKey((k) => k + 1);
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <div
      data-cursor="DSA LAB"
      className="exp-clip-frame relative mt-4 flex min-h-[430px] w-full flex-col justify-between overflow-hidden border border-[#f5f3ee]/14 bg-[#0b0b0a] sm:min-h-[470px] lg:aspect-[4/3]"
    >
      {/* Top specular cobalt edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1f5eff]/75 to-transparent"
      />

      {/* Top Editorial Recognition HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#f5f3ee]/10 bg-[#0e0e0d]/90 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            {!reducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1f5eff] opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1f5eff]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f5f3ee]/90">
            {activeTab === 0 ? "ALGO STUDIO // GRAPH ENGINE" : "DSA MATRIX // 200+ PROBLEMS"}
          </span>
        </div>

        {/* Authentic 5-Star HackerRank + LeetCode Badges Strip */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f3ee]/14 bg-[#141413] px-2.5 py-1">
            <span className="flex items-center gap-0.5 text-[#1f5eff]" aria-label="5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="h-2.5 w-2.5 fill-current" />
              ))}
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#f5f3ee]">
              C++ HACKERRANK
            </span>
          </div>

          <span className="rounded-full border border-[#1f5eff]/40 bg-[#1f5eff]/15 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#cfe0ff]">
            LEETCODE TOP BADGES
          </span>
        </div>
      </div>

      {/* Synchronized Interactive Canvas / Matrix Body */}
      <div className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 0 ? (
            <motion.div
              key="graph-engine"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 flex-col"
            >
              {/* Interactive Canvas Viewport */}
              <div className="relative flex-1 min-h-[220px] sm:min-h-[250px]">
                <AlgoGraphCanvas
                  result={traversal}
                  replayKey={replayKey}
                  reducedMotion={reducedMotion}
                  onSelectTarget={handleSelectTarget}
                />

                {/* Top-left unobtrusive interaction prompt */}
                <div className="pointer-events-none absolute left-4 top-3 flex items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#9b9890]">
                  <span>CLICK ANY NODE TO ROUTE</span>
                  <span className="hidden sm:inline text-[#f5f3ee]/20">·</span>
                  <span className="hidden sm:inline text-[#f5f3ee]/70">
                    00 → {targetId.replace("N", "").padStart(2, "0")}
                  </span>
                </div>

                {/* Top-right legend */}
                <div className="pointer-events-none absolute right-4 top-3 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9b9890] sm:flex">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#b8b2a6]" />
                    VISITED
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#cfe0ff]">
                    <span className="h-2 w-2 rounded-full bg-[#1f5eff]" />
                    OPTIMAL PATH
                  </span>
                </div>
              </div>

              {/* Algorithm Switcher + Live C++ STL Telemetry */}
              <div className="border-t border-[#f5f3ee]/10 bg-[#0e0e0d]/95 px-4 py-3 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-1 rounded-full border border-[#f5f3ee]/12 bg-[#0b0b0a] p-0.5">
                    {ALGO_IDS.map((id) => {
                      const active = algo === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleSelectAlgo(id)}
                          data-cursor="ALGO"
                          className={`relative rounded-full px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                            active ? "text-[#f5f3ee]" : "text-[#9b9890] hover:text-[#f5f3ee]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="algo-mode-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#1f5eff]"
                            />
                          )}
                          <span className="relative z-10">{ALGO_META[id].label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[#9b9890]">
                      COST <strong className="text-[#f5f3ee] tabular-nums">{traversal.totalCost}</strong>
                    </span>
                    <span className="text-[#9b9890]">
                      HOPS{" "}
                      <strong className="text-[#f5f3ee] tabular-nums">
                        {Math.max(0, traversal.path.length - 1)}
                      </strong>
                    </span>
                    <span className="hidden sm:inline text-[#1f5eff]">
                      {traversal.complexity}
                    </span>
                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label="Replay algorithm traversal"
                      data-cursor="REPLAY"
                      className="inline-flex items-center gap-1 rounded-full border border-[#f5f3ee]/18 px-2.5 py-1 text-[9.5px] text-[#f5f3ee] transition-colors hover:border-[#1f5eff] hover:bg-[#1f5eff]/20"
                    >
                      <RotateCw className="h-2.5 w-2.5" />
                      <span>REPLAY</span>
                    </button>
                  </div>
                </div>

                <div className="mt-2 truncate font-mono text-[10px] text-[#b8b2a6]">
                  <span className="mr-2 text-[#1f5eff]">C++ STL ›</span>
                  <span>{traversal.cppPrimitive}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="dsa-matrix"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.24 }}
              className="flex flex-1 flex-col justify-between p-4 sm:p-5"
            >
              {/* Pattern Selector Pills */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9890]">
                    200-CELL MILESTONE MATRIX · SELECT A DSA PATTERN
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1f5eff]">
                    LEETCODE · HACKERRANK
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {DSA_PATTERN_TRACKS.map((track, idx) => {
                    const isSelected = idx === selectedPatternIdx;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onMouseEnter={() => setSelectedPatternIdx(idx)}
                        onClick={() => setSelectedPatternIdx(idx)}
                        data-cursor="FILTER"
                        className={`rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                          isSelected
                            ? "border-[#1f5eff] bg-[#1f5eff] text-[#f5f3ee]"
                            : "border-[#f5f3ee]/14 bg-[#141413] text-[#9b9890] hover:border-[#f5f3ee]/35 hover:text-[#f5f3ee]"
                        }`}
                      >
                        <span className="mr-1 opacity-60">{track.code}</span>
                        {track.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 20 x 10 = 200 Problem Milestone Grid */}
              <div
                aria-label="200 problem solving milestone grid"
                style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
                className="my-4 grid gap-1 sm:gap-1.5"
              >
                {TOTAL_CELLS.map((cellIdx) => {
                  const inSelected =
                    cellIdx >= activePattern.range[0] &&
                    cellIdx <= activePattern.range[1];
                  return (
                    <span
                      key={cellIdx}
                      className={`aspect-square rounded-[2px] transition-all duration-300 ${
                        inSelected
                          ? "bg-[#1f5eff] shadow-[0_0_8px_rgba(31,94,255,0.6)] scale-[1.06]"
                          : "bg-[#f5f3ee]/[0.12]"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Active DSA Pattern Blueprint Readout */}
              <div className="border border-[#f5f3ee]/12 bg-[#111110] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f3ee]/10 pb-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f5f3ee]">
                    {activePattern.code} · {activePattern.title}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[#b8b2a6]">{activePattern.stl}</span>
                    <span className="text-[#1f5eff]">{activePattern.complexity}</span>
                  </div>
                </div>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#f5f3ee]/78 sm:text-[13px]">
                  {activePattern.focus}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Integrated Caption Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#f5f3ee]/12 bg-[#0e0e0d] px-4 py-2.5 sm:px-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f5f3ee]">
          {kicker} · {headline}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1f5eff]">
          200+ SOLVED · 5★ C++
        </span>
      </div>
    </div>
  );
}
