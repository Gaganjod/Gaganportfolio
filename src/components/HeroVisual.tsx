"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Play, Terminal } from "lucide-react";
import {
  ENGINEERING_MODULES,
  type EngineeringModule,
  type TokenKind,
} from "@/data/heroWorkbench";
import { useIsFinePointer, usePrefersReducedMotion } from "@/lib/useClientMedia";
import { HeroTopologyCanvas } from "./HeroTopologyCanvas";

const TOKEN_COLOR_MAP: Record<TokenKind, string> = {
  keyword: "text-[#6897ff]",
  type: "text-[#f5f3ee] font-medium",
  fn: "text-[#cfe0ff]",
  string: "text-[#d5ccb9]",
  number: "text-[#8fb2ff]",
  comment: "text-[#74716a] italic",
  operator: "text-[#9b9890]",
  plain: "text-[#ebe8e1]",
};

export function HeroVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useIsFinePointer();
  const enableTilt = finePointer && !reducedMotion;

  const [activeId, setActiveId] = useState<EngineeringModule["id"]>("cpp");
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);
  const [runSeed, setRunSeed] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerNormRef = useRef({ x: 0.52, y: 0.48, active: false });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24, mass: 0.6 });

  const rotateY = useTransform(smoothX, [0, 1], [-5.5, 5.5]);
  const rotateX = useTransform(smoothY, [0, 1], [5.5, -5.5]);

  const spotX = useTransform(smoothX, (v) => `${(v * 100).toFixed(1)}%`);
  const spotY = useTransform(smoothY, (v) => `${(v * 100).toFixed(1)}%`);
  const specularGradient = useMotionTemplate`radial-gradient(420px circle at ${spotX} ${spotY}, rgba(31, 94, 255, 0.16), rgba(245, 243, 238, 0.04) 42%, transparent 74%)`;

  const activeIndex = useMemo(
    () => ENGINEERING_MODULES.findIndex((m) => m.id === activeId),
    [activeId]
  );
  const activeModule = ENGINEERING_MODULES[activeIndex] ?? ENGINEERING_MODULES[0];

  useEffect(() => {
    if (reducedMotion) return;
    const t1 = window.setTimeout(() => setVisibleLogs(2), 260);
    const t2 = window.setTimeout(() => setVisibleLogs(3), 560);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [activeId, runSeed, reducedMotion]);

  const displayedLogCount = reducedMotion ? activeModule.logs.length : visibleLogs;

  const handleSelectModule = (id: EngineeringModule["id"]) => {
    setActiveId(id);
    setHoveredLine(null);
    setVisibleLogs(1);
    setRunSeed((n) => n + 1);
  };

  const handleReplayRun = () => {
    setVisibleLogs(1);
    setRunSeed((n) => n + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
    pointerNormRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    pointerNormRef.current = { x: 0.52, y: 0.48, active: false };
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="CODE"
      className="relative flex h-full w-full items-center justify-center py-7 sm:py-9 select-none"
      style={{ perspective: 1200 }}
    >
      {/* Live architectural circuit & data-packet backdrop */}
      <HeroTopologyCanvas
        reducedMotion={reducedMotion}
        activeIndex={activeIndex}
        pointerNormRef={pointerNormRef}
      />

      {/* Ambient electric cobalt radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_48%,rgba(31,94,255,0.2),rgba(14,14,13,0)_64%)]"
      />

      {/* 3D-tilting Engineering Artifact */}
      <motion.div
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[590px]"
      >
        {/* Top-left floating runtime pill */}
        <div
          className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-[#f5f3ee]/16 bg-[#141413]/92 px-3.5 py-1.5 backdrop-blur-md shadow-[0_12px_30px_-10px_rgba(0,0,0,0.85)] sm:absolute sm:-top-4 sm:left-5 sm:mb-0 sm:z-20"
          style={enableTilt ? { transform: "translateZ(24px)" } : undefined}
        >
          <span className="relative flex h-2 w-2">
            {!reducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1f5eff] opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1f5eff]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f5f3ee]/90">
            RUNTIME
          </span>
          <span className="h-3 w-[1px] bg-[#f5f3ee]/18" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#b8b2a6]">
            {activeModule.runtimeChip}
          </span>
        </div>

        {/* Primary Machined-Obsidian Code Monolith */}
        <div className="relative overflow-hidden rounded-2xl border border-[#f5f3ee]/14 bg-[#111110]/92 backdrop-blur-xl shadow-[0_32px_90px_-24px_rgba(0,0,0,0.92),0_0_56px_-24px_rgba(31,94,255,0.3)] sm:mt-2">
          {/* Specular top hairline edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1f5eff]/75 to-transparent"
          />

          {/* Cursor-reactive radial sheen */}
          {enableTilt && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{ background: specularGradient }}
            />
          )}

          {/* Header Chrome: File Path + Interactive 3-Module Tabs */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#f5f3ee]/10 px-4 py-3 sm:px-5 sm:pt-4">
            <div className="flex min-w-0 items-center gap-2">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-[#1f5eff]" />
              <span className="truncate font-mono text-[11px] tracking-[0.04em] text-[#f5f3ee]/85">
                {activeModule.filePath}
              </span>
              <span className="hidden rounded border border-[#f5f3ee]/14 bg-[#f5f3ee]/[0.04] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9b9890] sm:inline-block">
                {activeModule.languageBadge}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Engineering Stack Modules"
              className="flex items-center gap-1 rounded-full border border-[#f5f3ee]/10 bg-[#0b0b0a]/75 p-0.5"
            >
              {ENGINEERING_MODULES.map((mod) => {
                const isSelected = mod.id === activeId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectModule(mod.id)}
                    data-cursor="VIEW"
                    className={`relative rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                      isSelected
                        ? "text-[#f5f3ee]"
                        : "text-[#9b9890] hover:text-[#f5f3ee]/85"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-workbench-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#1f5eff]"
                      />
                    )}
                    <span className="relative z-10">
                      <span className="mr-1 opacity-60">{mod.index}</span>
                      {mod.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Syntax-Highlighted Source Buffer */}
          <div className="relative z-10 overflow-x-auto px-3 py-3.5 sm:px-5 sm:py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-[10.5px] leading-[1.68] sm:text-[11.5px] xl:text-[12px]"
              >
                {activeModule.lines.map((tokens, idx) => {
                  const lineNumber = idx + 1;
                  const isHighlighted =
                    hoveredLine !== null
                      ? hoveredLine === lineNumber
                      : lineNumber === activeModule.activeLine;

                  return (
                    <div
                      key={lineNumber}
                      onMouseEnter={() => setHoveredLine(lineNumber)}
                      onMouseLeave={() => setHoveredLine(null)}
                      className={`group relative flex items-center whitespace-pre rounded px-2 py-[1px] transition-colors duration-150 ${
                        isHighlighted ? "bg-[#1f5eff]/[0.11]" : "hover:bg-[#f5f3ee]/[0.03]"
                      }`}
                    >
                      {/* Active left gutter bar */}
                      <span
                        aria-hidden="true"
                        className={`mr-2.5 h-3.5 w-[2px] shrink-0 rounded-full transition-colors duration-150 ${
                          isHighlighted ? "bg-[#1f5eff]" : "bg-transparent"
                        }`}
                      />
                      <span className="mr-3.5 w-4 shrink-0 select-none text-right tabular-nums text-[#6e6c66]">
                        {String(lineNumber).padStart(2, "0")}
                      </span>
                      <code className="flex-1 tracking-[-0.01em]">
                        {tokens.map((token, tIdx) => (
                          <span key={tIdx} className={TOKEN_COLOR_MAP[token.kind]}>
                            {token.text}
                          </span>
                        ))}
                        {lineNumber === activeModule.activeLine && !reducedMotion && (
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-[13px] w-[6px] translate-y-[2px] animate-pulse bg-[#1f5eff]"
                          />
                        )}
                      </code>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Integrated Command & Execution Stream */}
          <div className="relative z-10 border-t border-[#f5f3ee]/10 bg-[#0b0b0a]/80 px-4 py-3 sm:px-5 sm:pb-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 font-mono text-[10.5px] text-[#9b9890]">
                <span className="text-[#1f5eff] font-semibold">$</span>
                <span className="truncate text-[#f5f3ee]/85">{activeModule.command}</span>
              </div>

              <button
                type="button"
                onClick={handleReplayRun}
                aria-label="Re-run active module simulation"
                data-cursor="EXEC"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1f5eff]/45 bg-[#1f5eff]/15 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#f5f3ee] transition-colors duration-200 hover:bg-[#1f5eff]"
              >
                <Play className="h-2.5 w-2.5 fill-current" />
                <span>RUN</span>
              </button>
            </div>

            <div className="mt-2.5 space-y-1.5 font-mono text-[10px] sm:text-[10.5px]">
              {activeModule.logs.slice(0, displayedLogCount).map((entry, logIdx) => (
                <motion.div
                  key={`${activeModule.id}-${runSeed}-${logIdx}`}
                  initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline gap-2.5"
                >
                  <span
                    className={`w-[52px] shrink-0 rounded px-1 py-0.5 text-center text-[9px] uppercase tracking-[0.1em] ${
                      entry.accent
                        ? "bg-[#1f5eff]/22 text-[#8fb2ff]"
                        : "bg-[#f5f3ee]/[0.06] text-[#b8b2a6]"
                    }`}
                  >
                    {entry.badge}
                  </span>
                  <span className="truncate text-[#f5f3ee]/78">{entry.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-right floating hardware-style specification plaque */}
        <div
          className="mt-3 grid grid-cols-2 gap-4 rounded-xl border border-[#f5f3ee]/16 bg-[#141413]/95 px-4 py-2.5 backdrop-blur-md shadow-[0_18px_40px_-14px_rgba(0,0,0,0.9)] sm:absolute sm:-bottom-5 sm:right-5 sm:z-20 sm:mt-0 sm:min-w-[290px]"
          style={enableTilt ? { transform: "translateZ(38px)" } : undefined}
        >
          {activeModule.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9b9890]">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-xs font-semibold tracking-tight text-[#f5f3ee] tabular-nums">
                {metric.value}
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#1f5eff]">
                {metric.meta}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
