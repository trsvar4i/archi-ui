"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { useInView } from "../../utils/useInView";
import "./text.css";

export interface GradientSweepTextProps {
  children: ReactNode;
  className?: string;
  /** Speed multiplier. */
  speed?: number;
  /** One full sweep in ms, before speed is applied. */
  duration?: number;
}

/** Text filled with a light band that keeps moving across the letters. Paused off screen. */
export function GradientSweepText({ children, className, speed = 1, duration = 3000 }: GradientSweepTextProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const style: CSSProperties = {
    ...cssVars({ "--ai-dur": `${duration / speed}ms` }),
    display: "inline-block",
    animationPlayState: inView ? "running" : "paused",
  };
  return (
    <span ref={ref} className={cn("ai-sweep", className)} style={style}>
      {children}
    </span>
  );
}
