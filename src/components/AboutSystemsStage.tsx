"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Layers, Play, RotateCw, Server } from "lucide-react";
import { CICD_STAGES, INFRA_TIERS } from "@/data/aboutSystems";
import { useIsFinePointer, usePrefersReducedMotion } from "@/lib/useClientMedia";

const SURFACE_CLASSES = {
  ivory: "border-[#141413]/16 bg-[#f5f3ee] text-[#141413]",
  titanium: "border-[#141413]/20 bg-[#dcd7cc] text-[#141413]",
  obsidian: "border-[#141413] bg-[#141413] text-[#f5f3ee]",
  cobalt: "border-[#1f5eff] bg-[#141413] text-[#f5f3ee]",
} as const;

export function AboutSystemsStage() {
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useIsFinePointer();
  const enableParallax = finePointer && !reducedMotion;

  const [mode, setMode] = useState<"topo" | "cicd">("topo");
  const [activeTierIdx, setActiveTierIdx] = useState<number>(3);
  const [pulseTier, setPulseTier] = useState<number>(3);
  const [pulseSeed, setPulseSeed] = useState<number>(0);

  const [activeCicdIdx, setActiveCicdIdx] = useState<number>(4);
  const [cicdSeed, setCicdSeed] = useState<number>(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });
  const tiltY = useTransform(smoothX, [0, 1], [-4, 4]);
  const tiltX = useTransform(smoothY, [0, 1], [4, -4]);

  useEffect(() => {
    if (reducedMotion || mode !== "topo") return;
    const t1 = window.setTimeout(() => setPulseTier(1), 220);
    const t2 = window.setTimeout(() => setPulseTier(2), 460);
    const t3 = window.setTimeout(() => setPulseTier(3), 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [pulseSeed, mode, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || mode !== "cicd" || cicdSeed === 0) return;
    const timers = [1, 2, 3, 4].map((idx) =>
      window.setTimeout(() => setActiveCicdIdx(idx), idx * 300)
    );
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [cicdSeed, mode, reducedMotion]);

  const displayedPulse = reducedMotion ? 3 : pulseTier;
  const activeTier = INFRA_TIERS[activeTierIdx] ?? INFRA_TIERS[0];
  const activeCicd = CICD_STAGES[activeCicdIdx] ?? CICD_STAGES[0];

  const handleModeSwitch = (nextMode: "topo" | "cicd") => {
    setMode(nextMode);
    if (nextMode === "topo") {
      setPulseTier(0);
      setPulseSeed((s) => s + 1);
    } else {
      setActiveCicdIdx(0);
      setCicdSeed((s) => s + 1);
    }
  };

  const handleReplayPulse = () => {
    setPulseTier(0);
    setPulseSeed((s) => s + 1);
  };

  const handleReplayCicd = () => {
    setActiveCicdIdx(0);
    setCicdSeed((s) => s + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableParallax || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[455px] w-full flex-col justify-between overflow-hidden border border-[#141413]/14 bg-[#ece8df] text-[#141413] sm:min-h-[485px]"
      style={{ perspective: 1100 }}
    >
      {/* Subtle architectural travertine coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,20,19,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top Interactive Switcher Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/12 bg-[#f5f3ee]/92 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {!reducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1f5eff] opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1f5eff]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#141413]">
            SYSTEMS STACK
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center rounded-full border border-[#141413]/14 bg-[#ece8df] p-0.5">
            <button
              type="button"
              onClick={() => handleModeSwitch("topo")}
              data-cursor="STACK"
              className={`relative rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                mode === "topo" ? "text-[#f5f3ee]" : "text-[#6e6c66] hover:text-[#141413]"
              }`}
            >
              {mode === "topo" && (
                <motion.span
                  layoutId="about-stage-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#141413]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1">
                <Layers className="h-2.5 w-2.5" />
                TOPOLOGY
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleModeSwitch("cicd")}
              data-cursor="CI/CD"
              className={`relative rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                mode === "cicd" ? "text-[#f5f3ee]" : "text-[#6e6c66] hover:text-[#141413]"
              }`}
            >
              {mode === "cicd" && (
                <motion.span
                  layoutId="about-stage-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#1f5eff]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1">
                <Server className="h-2.5 w-2.5" />
                CI/CD
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={mode === "topo" ? handleReplayPulse : handleReplayCicd}
            aria-label={mode === "topo" ? "Pulse architecture stack" : "Simulate CI/CD deploy"}
            data-cursor="RUN"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#141413]/16 bg-[#f5f3ee] text-[#141413] transition-colors hover:border-[#1f5eff] hover:text-[#1f5eff]"
          >
            {mode === "topo" ? (
              <RotateCw className="h-3 w-3" />
            ) : (
              <Play className="h-3 w-3 fill-current" />
            )}
          </button>
        </div>
      </div>

      {/* Main Interactive Architecture Area */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4">
        <AnimatePresence mode="wait">
          {mode === "topo" ? (
            <motion.div
              key="about-topo"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 flex-col justify-between gap-3.5"
            >
              {/* Spatial 3D-tilting 4-Tier Stack + Vertical Optical Spine */}
              <motion.div
                style={
                  enableParallax
                    ? { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
                    : undefined
                }
                className="relative flex flex-col gap-2 pl-5"
              >
                {/* Vertical optical bus rail connecting L1 -> L4 */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-4 left-1.5 top-4 w-[2px] bg-[#141413]/15"
                >
                  <motion.div
                    initial={false}
                    animate={{
                      height: `${((displayedPulse + 1) / INFRA_TIERS.length) * 100}%`,
                    }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full bg-[#1f5eff]"
                  />
                </div>

                {INFRA_TIERS.map((tier, idx) => {
                  const isActive = idx === activeTierIdx;
                  const isPulsed = idx <= displayedPulse;
                  const isDark = tier.surface === "obsidian" || tier.surface === "cobalt";

                  return (
                    <motion.button
                      key={tier.id}
                      type="button"
                      onMouseEnter={() => setActiveTierIdx(idx)}
                      onClick={() => setActiveTierIdx(idx)}
                      animate={
                        reducedMotion
                          ? undefined
                          : { x: isActive ? 4 : 0 }
                      }
                      transition={{ duration: 0.2 }}
                      data-cursor="LAYER"
                      className={`group relative flex items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-shadow duration-200 ${
                        SURFACE_CLASSES[tier.surface]
                      } ${
                        isActive
                          ? "ring-1 ring-[#1f5eff] shadow-[0_14px_28px_-16px_rgba(31,94,255,0.55)]"
                          : ""
                      }`}
                    >
                      {/* Spine connection dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[18px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border transition-colors duration-200 ${
                          isActive
                            ? "border-[#1f5eff] bg-[#1f5eff]"
                            : isPulsed
                              ? "border-[#1f5eff] bg-[#f5f3ee]"
                              : "border-[#141413]/30 bg-[#ece8df]"
                        }`}
                      />

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                          <span
                            className={
                              isActive
                                ? "text-[#1f5eff] font-semibold"
                                : isDark
                                  ? "text-[#b8b2a6]"
                                  : "text-[#6e6c66]"
                            }
                          >
                            {tier.index}
                          </span>
                          <span className="truncate font-semibold">{tier.title}</span>
                        </div>
                        <div
                          className={`mt-0.5 truncate font-mono text-[9.5px] ${
                            isDark ? "text-[#f5f3ee]/72" : "text-[#141413]/72"
                          }`}
                        >
                          {tier.subtitle}
                        </div>
                      </div>

                      <div className="hidden shrink-0 items-center gap-1 sm:flex">
                        {tier.stack.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className={`border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] ${
                              isDark
                                ? "border-[#f5f3ee]/16 bg-[#f5f3ee]/[0.06] text-[#f5f3ee]/85"
                                : "border-[#141413]/14 bg-[#ece8df]/70 text-[#141413]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>

              {/* Active Tier Spec Readout */}
              <div className="border border-[#141413]/14 bg-[#f5f3ee] p-3.5 shadow-[0_10px_24px_-16px_rgba(20,20,19,0.28)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/10 pb-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#141413]">
                    {activeTier.index} · {activeTier.title}
                  </span>
                  <span className="text-[#1f5eff]">{activeTier.boundary}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#141413]/82">
                  {activeTier.role}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeTier.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#141413]/14 bg-[#ece8df] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#141413]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="about-cicd"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 flex-col justify-between gap-3.5"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6e6c66]">
                <span>AUTOMATED DELIVERY PIPELINE · CLICK A STAGE</span>
                <span className="text-[#1f5eff]">
                  STEP {activeCicd.step} / 05
                </span>
              </div>

              {/* 5-Step CI/CD Pipeline Rail */}
              <div className="relative space-y-2">
                {CICD_STAGES.map((stage, idx) => {
                  const isSelected = idx === activeCicdIdx;
                  const isCompleted = idx <= activeCicdIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveCicdIdx(idx)}
                      data-cursor="STAGE"
                      className={`flex w-full items-center justify-between gap-3 border px-3 py-2 text-left transition-colors duration-200 ${
                        isSelected
                          ? "border-[#1f5eff] bg-[#141413] text-[#f5f3ee]"
                          : isCompleted
                            ? "border-[#141413]/25 bg-[#f5f3ee] text-[#141413]"
                            : "border-[#141413]/12 bg-[#f5f3ee]/65 text-[#6e6c66] hover:border-[#141413]/30 hover:text-[#141413]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-semibold ${
                            isSelected
                              ? "bg-[#1f5eff] text-[#f5f3ee]"
                              : isCompleted
                                ? "bg-[#141413] text-[#f5f3ee]"
                                : "border border-[#141413]/25 text-[#6e6c66]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                            {stage.label}
                          </div>
                          <div
                            className={`truncate font-mono text-[9px] ${
                              isSelected ? "text-[#f5f3ee]/70" : "text-[#6e6c66]"
                            }`}
                          >
                            {stage.action}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] ${
                          isSelected
                            ? "border-[#1f5eff]/50 bg-[#1f5eff]/20 text-[#cfe0ff]"
                            : "border-[#141413]/14 bg-[#ece8df] text-[#141413]"
                        }`}
                      >
                        {stage.tool}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active CI/CD Stage Inspector */}
              <div className="border border-[#141413]/14 bg-[#f5f3ee] p-3.5">
                <div className="flex items-center justify-between border-b border-[#141413]/10 pb-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#141413]">
                    {activeCicd.step} · {activeCicd.tool}
                  </span>
                  <span className="text-[#1f5eff]">AUTOMATED</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#141413]/82">
                  {activeCicd.detail}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
