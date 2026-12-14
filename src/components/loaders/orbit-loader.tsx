"use client";

import { cn } from "../../utils/cn";
import { useInView } from "../../utils/useInView";
import "./loaders.css";

export interface OrbitLoaderProps {
  className?: string;
  /** Number of dots on the orbit. */
  density?: number;
  /** Speed multiplier. */
  speed?: number;
  /** Accessible label announced to assistive technology. */
  label?: string;
}

/** Dots circle a centre point at equal intervals. Paused while off screen. */
export function OrbitLoader({ className, density = 6, speed = 1, label = "Loading" }: OrbitLoaderProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const count = Math.min(12, Math.max(3, Math.round(density)));
  const playState = inView ? "running" : "paused";

  return (
    <span ref={ref} role="status" aria-label={label} className={cn("ai-loader ai-orbit", className)} style={{ animationDuration: `${1800 / speed}ms`, animationPlayState: playState }}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="ai-orbit-arm"
          aria-hidden="true"
          style={{ transform: `rotate(${(i * 360) / count}deg)` }}
        >
          <span className="ai-orbit-dot" style={{ opacity: 0.15 + (i / count) * 0.85 }} />
        </span>
      ))}
    </span>
  );
}
