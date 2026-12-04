"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/useClientMedia";

export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const start = performance.now();
    const duration = 740;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const frame = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(frame);
      } else {
        timeoutId = setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0b0b0a] px-6 py-8 text-[#f5f3ee] sm:px-12 sm:py-10 pointer-events-none"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#9b9890]">
            <span>GAGAN</span>
            <span>B.TECH CSE · PORTFOLIO 2026</span>
          </div>

          <div className="my-auto flex flex-col gap-4">
            <div className="overflow-hidden pb-2 -mb-2">
              <motion.p
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-3xl italic leading-[1.15] tracking-tight text-[#f5f3ee]/85 sm:text-5xl"
              >
                Code, systems, and cloud architecture.
              </motion.p>
            </div>
            <div className="h-[1px] w-full bg-[#f5f3ee]/15 overflow-hidden">
              <div
                className="h-full bg-[#1f5eff] transition-transform duration-150 ease-out origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#9b9890]">
            <span>FULL-STACK · C++ · DEVOPS</span>
            <span className="tabular-nums text-2xl font-medium text-[#f5f3ee] sm:text-3xl">
              {String(progress).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
