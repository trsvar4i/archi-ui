"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { useInView } from "../../utils/useInView";
import "./cards.css";

export interface BorderBeamCardProps {
  children: ReactNode;
  className?: string;
  /** Speed multiplier for the beam. */
  speed?: number;
  /** One lap of the beam in ms, before speed is applied. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
}

/** A card whose border carries a bright beam that keeps circling. Paused while off screen. */
export function BorderBeamCard({ children, className, speed = 1, duration = 4000, radius = 24 }: BorderBeamCardProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const style: CSSProperties = {
    ...cssVars({ "--ai-dur": `${duration / speed}ms`, "--ai-radius": `${radius}px` }),
    animationPlayState: inView ? "running" : "paused",
  };
  return (
    <div ref={ref} className={cn("ai-card ai-beam", className)} style={style}>
      <div className="ai-beam-inner">{children}</div>
    </div>
  );
}
