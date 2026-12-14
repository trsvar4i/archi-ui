"use client";

import { cn } from "../../utils/cn";
import { useInView } from "../../utils/useInView";
import "./loaders.css";

export interface WaveSpinnerProps {
  className?: string;
  /** Speed multiplier. */
  speed?: number;
  /** Bar height multiplier. */
  scale?: number;
  /** Accessible label announced to assistive technology. */
  label?: string;
}

const BAR_COUNT = 5;

/** Five bars rise and fall in sequence. Paused while off screen. */
export function WaveSpinner({ className, speed = 1, scale = 1, label = "Loading" }: WaveSpinnerProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const playState = inView ? "running" : "paused";

  return (
    <span ref={ref} role="status" aria-label={label} className={cn("ai-loader ai-wave", className)} style={{ height: `${40 * scale}px` }}>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <span
          key={i}
          className="ai-wave-bar"
          aria-hidden="true"
          style={{
            animationDuration: `${1000 / speed}ms`,
            animationDelay: `${(-i * 120) / speed}ms`,
            animationPlayState: playState,
          }}
        />
      ))}
    </span>
  );
}
