"use client";

import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./backgrounds.css";

export interface NoiseGradientProps {
  className?: string;
  /** Three gradient colours. */
  colors?: [string, string, string];
  /** Grain strength, 0 to 1. */
  intensity?: number;
  /** One shift cycle in ms, before speed is applied. */
  duration?: number;
  /** Speed multiplier. */
  speed?: number;
}

/** An animated gradient with a film-grain layer. CSS only; the animation is stopped by the reduced-motion rule. */
export function NoiseGradient({ className, colors = ["#1f2937", "#6d28d9", "#0f766e"], intensity = 0.35, duration = 12000, speed = 1 }: NoiseGradientProps) {
  const style = cssVars({
    "--ai-c1": colors[0],
    "--ai-c2": colors[1],
    "--ai-c3": colors[2],
    "--ai-intensity": intensity,
    "--ai-dur": `${duration / speed}ms`,
  });
  return <div aria-hidden="true" className={cn("ai-bg ai-noise-gradient", className)} style={style} />;
}
