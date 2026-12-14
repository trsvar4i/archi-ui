"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./backgrounds.css";

export interface GridGlowProps {
  className?: string;
  /** Cell size of the grid in px. */
  density?: number;
  /** Brightness of the highlighted grid near the pointer, 0 to 1. */
  intensity?: number;
  /** When false the glow stays in the centre instead of following the pointer. */
  pointer?: boolean;
}

/** A line grid whose cells light up around the pointer. Coordinates go straight to CSS variables. */
export function GridGlow({ className, density = 40, intensity = 0.8, pointer = true }: GridGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;
    const place = (x: number, y: number) => {
      layer.style.setProperty("--ai-x", `${x}px`);
      layer.style.setProperty("--ai-y", `${y}px`);
    };
    const rect = host.getBoundingClientRect();
    place(rect.width / 2, rect.height / 2);
    if (!pointer || reduce) return;
    const handle = (event: PointerEvent) => {
      const r = host.getBoundingClientRect();
      place(event.clientX - r.left, event.clientY - r.top);
    };
    host.addEventListener("pointermove", handle);
    return () => host.removeEventListener("pointermove", handle);
  }, [pointer, reduce]);

  const style: CSSProperties = cssVars({ "--ai-cell": `${density}px`, "--ai-intensity": intensity });

  return (
    <div ref={ref} aria-hidden="true" className={cn("ai-bg", className)} style={style}>
      <div className="ai-grid-lines" />
      <div className="ai-grid-glow" />
    </div>
  );
}
