"use client";

import React, { useEffect, useRef } from "react";
import {
  ALGO_EDGES,
  ALGO_NODES,
  type GraphTraversalResult,
} from "@/data/algoShowcase";

interface AlgoGraphCanvasProps {
  result: GraphTraversalResult;
  replayKey: number;
  reducedMotion: boolean;
  onSelectTarget: (nodeId: string) => void;
}

function edgeKey(a: string, b: string): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

export function AlgoGraphCanvas({
  result,
  replayKey,
  reducedMotion,
  onSelectTarget,
}: AlgoGraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredNodeRef = useRef<string | null>(null);
  const resultRef = useRef(result);
  const animStartRef = useRef(0);

  useEffect(() => {
    resultRef.current = result;
    animStartRef.current = performance.now();
  }, [result, replayKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    animStartRef.current = performance.now();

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

    const draw = (now: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const res = resultRef.current;
      const elapsedSec = reducedMotion ? 10 : Math.max(0, (now - animStartRef.current) / 1000);

      // Subtle architectural grid
      const gridStep = 44;
      ctx.strokeStyle = "rgba(245, 243, 238, 0.045)";
      ctx.lineWidth = 1;
      for (let gx = gridStep; gx < width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = gridStep; gy < height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Compute node pixel positions
      const nodePos = new Map<string, { x: number; y: number }>();
      for (const n of ALGO_NODES) {
        nodePos.set(n.id, { x: n.x * width, y: n.y * height });
      }

      // Build traversal sets based on animation progress
      const visitDuration = 0.85;
      const visitFrac = Math.min(1, elapsedSec / visitDuration);
      const visibleVisitedCount = reducedMotion
        ? res.visitOrder.length
        : Math.max(1, Math.ceil(visitFrac * res.visitOrder.length));
      const visibleVisited = new Set(res.visitOrder.slice(0, visibleVisitedCount));

      const visibleExploredCount = reducedMotion
        ? res.exploredEdges.length
        : Math.floor(visitFrac * res.exploredEdges.length);
      const visibleExplored = new Set(
        res.exploredEdges
          .slice(0, visibleExploredCount)
          .map(([a, b]) => edgeKey(a, b))
      );

      const pathRevealReady = reducedMotion || elapsedSec >= visitDuration;
      const pathProgress = reducedMotion
        ? 1
        : Math.min(1, Math.max(0, (elapsedSec - visitDuration) / 0.45));

      const pathEdgeSet = new Set<string>();
      for (let i = 0; i < res.path.length - 1; i++) {
        pathEdgeSet.add(edgeKey(res.path[i], res.path[i + 1]));
      }
      const pathNodeSet = new Set(res.path);
      const hoveredId = hoveredNodeRef.current;

      // Draw base + explored edges
      for (const edge of ALGO_EDGES) {
        const p1 = nodePos.get(edge.from);
        const p2 = nodePos.get(edge.to);
        if (!p1 || !p2) continue;

        const k = edgeKey(edge.from, edge.to);
        const isPath = pathRevealReady && pathEdgeSet.has(k);
        const isExplored = visibleExplored.has(k);
        const isHoveredEdge =
          hoveredId !== null && (edge.from === hoveredId || edge.to === hoveredId);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        if (isPath) {
          ctx.strokeStyle = `rgba(31, 94, 255, ${0.35 + pathProgress * 0.65})`;
          ctx.lineWidth = 2.6;
        } else if (isHoveredEdge) {
          ctx.strokeStyle = "rgba(245, 243, 238, 0.42)";
          ctx.lineWidth = 1.6;
        } else if (isExplored) {
          ctx.strokeStyle = "rgba(184, 178, 166, 0.42)";
          ctx.lineWidth = 1.4;
        } else {
          ctx.strokeStyle = "rgba(245, 243, 238, 0.11)";
          ctx.lineWidth = 1;
        }
        ctx.stroke();

        // Subtle glow pass on optimal path
        if (isPath) {
          ctx.save();
          ctx.strokeStyle = `rgba(31, 94, 255, ${0.26 * pathProgress})`;
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
          ctx.restore();
        }

        // Edge weight badge
        const mx = (p1.x + p2.x) * 0.5;
        const my = (p1.y + p2.y) * 0.5;
        ctx.fillStyle = isPath ? "#101b3a" : "#0e0e0d";
        ctx.strokeStyle = isPath
          ? "rgba(31, 94, 255, 0.72)"
          : "rgba(245, 243, 238, 0.12)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(mx - 9, my - 7, 18, 14, 4);
        ctx.fill();
        ctx.stroke();

        ctx.font = "500 9px 'JetBrains Mono', ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isPath
          ? "#cfe0ff"
          : isExplored
            ? "#b8b2a6"
            : "rgba(155, 152, 144, 0.62)";
        ctx.fillText(String(edge.weight), mx, my + 0.5);
      }

      // Traveling optical data pulse along final optimal path
      if (!reducedMotion && pathProgress >= 0.95 && res.path.length > 1) {
        const segCount = res.path.length - 1;
        const t = ((elapsedSec - visitDuration) * 0.72) % 1;
        const scaled = t * segCount;
        const segIdx = Math.min(segCount - 1, Math.floor(scaled));
        const localT = scaled - segIdx;
        const a = nodePos.get(res.path[segIdx]);
        const b = nodePos.get(res.path[segIdx + 1]);
        if (a && b) {
          const px = a.x + (b.x - a.x) * localT;
          const py = a.y + (b.y - a.y) * localT;
          const halo = ctx.createRadialGradient(px, py, 0, px, py, 14);
          halo.addColorStop(0, "rgba(31, 94, 255, 0.95)");
          halo.addColorStop(0.45, "rgba(143, 178, 255, 0.45)");
          halo.addColorStop(1, "rgba(31, 94, 255, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, 14, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#f5f3ee";
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw nodes
      for (const node of ALGO_NODES) {
        const pos = nodePos.get(node.id);
        if (!pos) continue;

        const isStart = node.id === res.startId;
        const isTarget = node.id === res.targetId;
        const isOnPath = pathRevealReady && pathNodeSet.has(node.id);
        const isVisited = visibleVisited.has(node.id);
        const isHovered = hoveredId === node.id;

        const radius = isStart || isTarget ? 15 : isOnPath ? 13.5 : 12;

        // Ambient node halo for start, target, or hovered
        if (isStart || isTarget || isHovered) {
          const glow = ctx.createRadialGradient(
            pos.x,
            pos.y,
            radius * 0.4,
            pos.x,
            pos.y,
            radius * 2.1
          );
          glow.addColorStop(
            0,
            isTarget || isStart
              ? "rgba(31, 94, 255, 0.36)"
              : "rgba(245, 243, 238, 0.18)"
          );
          glow.addColorStop(1, "rgba(31, 94, 255, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, radius * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isTarget
          ? "#1f5eff"
          : isStart
            ? "#f5f3ee"
            : isOnPath
              ? "#152654"
              : "#141413";
        ctx.fill();

        ctx.lineWidth = isOnPath || isTarget || isHovered ? 1.8 : 1.1;
        ctx.strokeStyle = isTarget
          ? "#8fb2ff"
          : isStart
            ? "#1f5eff"
            : isOnPath
              ? "#1f5eff"
              : isVisited
                ? "#b8b2a6"
                : "rgba(245, 243, 238, 0.28)";
        ctx.stroke();

        // Node index label
        ctx.font = "600 10px 'JetBrains Mono', ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isStart
          ? "#141413"
          : isTarget || isOnPath
            ? "#f5f3ee"
            : isVisited
              ? "#f5f3ee"
              : "#9b9890";
        ctx.fillText(node.label, pos.x, pos.y + 0.5);

        // Micro SRC / DST / Hover callouts
        if (isStart || isTarget || isHovered) {
          const tag = isStart ? "SRC" : isTarget ? "DST" : "ROUTE";
          ctx.font = "500 8.5px 'JetBrains Mono', ui-monospace, monospace";
          ctx.fillStyle = isTarget
            ? "#8fb2ff"
            : isStart
              ? "#f5f3ee"
              : "#b8b2a6";
          ctx.fillText(tag, pos.x, pos.y - radius - 8);
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reducedMotion) {
      draw(performance.now());
      return () => ro.disconnect();
    }

    const tick = (now: number) => {
      draw(now);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [reducedMotion]);

  const findHitNode = (e: React.PointerEvent<HTMLCanvasElement> | React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    for (const node of ALGO_NODES) {
      const nx = node.x * rect.width;
      const ny = node.y * rect.height;
      if (Math.hypot(px - nx, py - ny) <= 22) {
        return node;
      }
    }
    return null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const hit = findHitNode(e);
    hoveredNodeRef.current = hit?.id ?? null;
    if (canvasRef.current) {
      canvasRef.current.style.cursor =
        hit && hit.id !== result.startId ? "pointer" : "default";
    }
  };

  const handlePointerLeave = () => {
    hoveredNodeRef.current = null;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = findHitNode(e);
    if (hit && hit.id !== result.startId) {
      onSelectTarget(hit.id);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      aria-label="Interactive weighted graph shortest-path simulator. Click any node to compute the path from node 00."
      className="h-full w-full touch-manipulation"
    />
  );
}
