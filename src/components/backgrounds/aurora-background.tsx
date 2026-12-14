"use client";

import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./backgrounds.css";

export interface AuroraBackgroundProps {
  className?: string;
  /** Three colours for the drifting blobs. */
  colors?: [string, string, string];
  /** Blob opacity, 0 to 1. */
  intensity?: number;
  /** One drift cycle in ms, before speed is applied. */
  duration?: number;
  /** Speed multiplier. */
  speed?: number;
}

/**
 * Soft, blurred colour blobs that drift slowly behind content. CSS only; the animation runs
 * when the element is rendered and is removed by the global reduced-motion rule.
 */
export function AuroraBackground({
  className,
  colors = ["#6ee7b7", "#60a5fa", "#f0abfc"],
  intensity = 0.6,
  duration = 14000,
  speed = 1,
}: AuroraBackgroundProps) {
  const style = cssVars({ "--ai-intensity": intensity, "--ai-dur": `${duration / speed}ms` });
  return (
    <div aria-hidden="true" className={cn("ai-bg", className)} style={{ ...style, background: "var(--ai-bg)" }}>
      {colors.map((color, i) => (
        <span
          key={`${color}-${i}`}
          className="ai-aurora-blob"
          style={{ background: color }}
        />
      ))}
    </div>
  );
}
