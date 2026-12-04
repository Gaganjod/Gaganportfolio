"use client";

import React, { useEffect, useRef } from "react";

interface HeroTopologyCanvasProps {
  reducedMotion: boolean;
  activeIndex: number;
  pointerNormRef: React.RefObject<{ x: number; y: number; active: boolean }>;
}

interface TraceRoute {
  points: readonly [number, number][];
  label: string;
  speed: number;
  offset: number;
}

const TRACE_ROUTES: readonly TraceRoute[] = [
  {
    points: [
      [0.06, 0.16],
      [0.24, 0.16],
      [0.24, 0.34],
      [0.42, 0.34],
    ],
    label: "CPP20",
    speed: 0.28,
    offset: 0.1,
  },
  {
    points: [
      [0.94, 0.2],
      [0.78, 0.2],
      [0.78, 0.42],
      [0.64, 0.42],
    ],
    label: "NEXT15",
    speed: 0.24,
    offset: 0.45,
  },
  {
    points: [
      [0.08, 0.84],
      [0.28, 0.84],
      [0.28, 0.68],
      [0.44, 0.68],
    ],
    label: "MONGO",
    speed: 0.22,
    offset: 0.72,
  },
  {
    points: [
      [0.92, 0.86],
      [0.72, 0.86],
      [0.72, 0.66],
      [0.58, 0.66],
    ],
    label: "AWS",
    speed: 0.31,
    offset: 0.3,
  },
];

function samplePolyline(
  pts: readonly [number, number][],
  width: number,
  height: number,
  progress: number
): { x: number; y: number } {
  const scaled = pts.map(([px, py]) => [px * width, py * height] as const);
  const segLengths: number[] = [];
  let total = 0;

  for (let i = 0; i < scaled.length - 1; i++) {
    const dx = scaled[i + 1][0] - scaled[i][0];
    const dy = scaled[i + 1][1] - scaled[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }

  let target = (((progress % 1) + 1) % 1) * total;
  for (let i = 0; i < segLengths.length; i++) {
    if (target <= segLengths[i] || i === segLengths.length - 1) {
      const ratio = segLengths[i] > 0 ? target / segLengths[i] : 0;
      return {
        x: scaled[i][0] + (scaled[i + 1][0] - scaled[i][0]) * ratio,
        y: scaled[i][1] + (scaled[i + 1][1] - scaled[i][1]) * ratio,
      };
    }
    target -= segLengths[i];
  }

  return { x: scaled[0][0], y: scaled[0][1] };
}

export function HeroTopologyCanvas({
  reducedMotion,
  activeIndex,
  pointerNormRef,
}: HeroTopologyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIdxRef = useRef(activeIndex);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (elapsedSec: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const pointer = pointerNormRef.current;
      const px = pointer?.active ? pointer.x * width : width * 0.52;
      const py = pointer?.active ? pointer.y * height : height * 0.48;

      // Subtle radial pointer spotlight behind circuitry
      const aura = ctx.createRadialGradient(px, py, 10, px, py, Math.max(width, height) * 0.48);
      aura.addColorStop(0, "rgba(31, 94, 255, 0.14)");
      aura.addColorStop(0.55, "rgba(31, 94, 255, 0.03)");
      aura.addColorStop(1, "rgba(14, 14, 13, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Precision drafting crosshairs
      const step = 64;
      ctx.strokeStyle = "rgba(184, 178, 166, 0.14)";
      ctx.lineWidth = 1;
      for (let gx = step * 0.5; gx < width; gx += step) {
        for (let gy = step * 0.5; gy < height; gy += step) {
          const dist = Math.hypot(gx - px, gy - py);
          const near = Math.max(0, 1 - dist / 180);
          ctx.strokeStyle =
            near > 0.15
              ? `rgba(31, 94, 255, ${0.18 + near * 0.35})`
              : "rgba(184, 178, 166, 0.12)";
          ctx.beginPath();
          ctx.moveTo(gx - 3, gy);
          ctx.lineTo(gx + 3, gy);
          ctx.moveTo(gx, gy - 3);
          ctx.lineTo(gx, gy + 3);
          ctx.stroke();
        }
      }

      // Concentric calibration ring framing the monolith
      const cx = width * 0.5;
      const cy = height * 0.5;
      const ringRadius = Math.min(width, height) * 0.43;

      ctx.save();
      ctx.setLineDash([3, 7]);
      ctx.strokeStyle = "rgba(184, 178, 166, 0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Rotating cobalt telemetry arc segment
      const arcAngle = reducedMotion ? -0.4 : elapsedSec * 0.22;
      ctx.strokeStyle = "rgba(31, 94, 255, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius + 10, arcAngle, arcAngle + Math.PI * 0.42);
      ctx.stroke();

      // Orthogonal system bus traces & moving signal packets
      const highlighted = activeIdxRef.current;
      TRACE_ROUTES.forEach((route, idx) => {
        const isPrimary = idx === highlighted || (highlighted === 2 && idx === 3);

        ctx.beginPath();
        route.points.forEach(([rx, ry], pIdx) => {
          const x = rx * width;
          const y = ry * height;
          if (pIdx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = isPrimary
          ? "rgba(31, 94, 255, 0.38)"
          : "rgba(245, 243, 238, 0.1)";
        ctx.lineWidth = isPrimary ? 1.25 : 1;
        ctx.stroke();

        // Origin terminal node
        const [ox, oy] = route.points[0];
        ctx.fillStyle = isPrimary ? "#1f5eff" : "rgba(184, 178, 166, 0.55)";
        ctx.beginPath();
        ctx.arc(ox * width, oy * height, isPrimary ? 3 : 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Micro label beside origin node
        ctx.font = "500 9px 'JetBrains Mono', ui-monospace, monospace";
        ctx.fillStyle = isPrimary
          ? "rgba(245, 243, 238, 0.72)"
          : "rgba(155, 152, 144, 0.45)";
        const labelX = ox < 0.5 ? ox * width + 8 : ox * width - 42;
        ctx.fillText(route.label, labelX, oy * height - 7);

        // Animated signal packet along trace
        const progress = reducedMotion
          ? 0.55
          : route.offset + elapsedSec * route.speed;
        const pos = samplePolyline(route.points, width, height, progress);

        const glow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 12);
        glow.addColorStop(
          0,
          isPrimary ? "rgba(31, 94, 255, 0.85)" : "rgba(245, 243, 238, 0.45)"
        );
        glow.addColorStop(1, "rgba(31, 94, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isPrimary ? "#f5f3ee" : "#b8b2a6";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, isPrimary ? 2.4 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reducedMotion) {
      drawFrame(0);
      return () => ro.disconnect();
    }

    const tick = (now: number) => {
      drawFrame((now - startTime) / 1000);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [reducedMotion, pointerNormRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
