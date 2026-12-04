"use client";

import React, { Component } from "react";
import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/lib/useClientMedia";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <HeroVisualFallback />,
});

function HeroVisualFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 440 440"
        className="h-[88%] w-[88%] opacity-75"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="220"
          r="176"
          stroke="rgba(184,178,166,0.28)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <polygon
          points="220,90 330,155 330,285 220,350 110,285 110,155"
          fill="#141413"
          stroke="rgba(245,243,238,0.28)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="220"
          cy="220"
          rx="168"
          ry="74"
          transform="rotate(-24 220 220)"
          stroke="#1f5eff"
          strokeWidth="1.4"
          strokeOpacity="0.72"
        />
      </svg>
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroVisualFallback />;
    }
    return this.props.children;
  }
}

export function HeroVisual() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      data-cursor="3D SYSTEM"
    >
      {/* Ambient cobalt radial aura behind sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_52%_48%,rgba(31,94,255,0.22),rgba(14,14,13,0)_62%)]"
      />

      {/* Full interactive Three.js 3D architectural sculpture (no profile photo) */}
      <div className="relative h-full w-full">
        <WebGLErrorBoundary>
          <HeroCanvas reducedMotion={reducedMotion} />
        </WebGLErrorBoundary>
      </div>
    </div>
  );
}
