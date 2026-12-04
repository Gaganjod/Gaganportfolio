"use client";

import React, { useEffect, useRef, useState } from "react";
import { useIsFinePointer, usePrefersReducedMotion } from "@/lib/useClientMedia";

export function CustomCursor() {
  const finePointer = useIsFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button"
      );
      if (target) {
        setActive(true);
        setLabel(target.dataset.cursor ?? "");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const onMouseLeave = () => {
      setActive(false);
      setLabel("");
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85] hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 transition-[width,height,background-color,border-color] duration-200 ease-out will-change-transform"
        style={{
          width: label ? 76 : active ? 44 : 28,
          height: label ? 76 : active ? 44 : 28,
          borderRadius: "9999px",
          border: label
            ? "1px solid rgba(31, 94, 255, 0.9)"
            : active
              ? "1px solid rgba(31, 94, 255, 0.75)"
              : "1px solid rgba(155, 152, 144, 0.45)",
          backgroundColor: label ? "rgba(31, 94, 255, 0.94)" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {label ? (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#f5f3ee]">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1f5eff] will-change-transform transition-opacity duration-150"
        style={{ opacity: label ? 0 : 1 }}
      />
    </div>
  );
}
