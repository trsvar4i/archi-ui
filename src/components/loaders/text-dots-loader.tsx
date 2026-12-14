"use client";

import { cn } from "../../utils/cn";
import { useInView } from "../../utils/useInView";
import "./loaders.css";

export interface TextDotsLoaderProps {
  className?: string;
  /** Text shown before the dots. */
  label?: string;
  /** Speed multiplier. */
  speed?: number;
}

/** A label followed by three dots that bounce in turn. Paused while off screen. */
export function TextDotsLoader({ className, label = "Loading", speed = 1 }: TextDotsLoaderProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const playState = inView ? "running" : "paused";

  return (
    <span ref={ref} role="status" aria-label={`${label}…`} className={cn("ai-loader ai-dots-text", className)}>
      <span aria-hidden="true">{label}</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="ai-dots-dot"
          style={{
            animationDuration: `${1200 / speed}ms`,
            animationDelay: `${(i * 160) / speed}ms`,
            animationPlayState: playState,
          }}
        />
      ))}
    </span>
  );
}
