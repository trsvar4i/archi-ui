"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import { useInView } from "../../utils/useInView";
import "./loaders.css";

export interface GooeyLoaderProps {
  className?: string;
  /** Speed multiplier for the merge cycle. */
  speed?: number;
  /** Goo amount, 0 to 1. Higher values merge the blobs more strongly. */
  intensity?: number;
  /** Accessible label announced to assistive technology. */
  label?: string;
}

/** Two blobs stretch toward each other and merge through an SVG goo filter. Paused while off screen. */
export function GooeyLoader({ className, speed = 1, intensity = 0.5, label = "Loading" }: GooeyLoaderProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const filterId = `goo-${safeId(useId())}`;
  const blur = 4 + intensity * 8;
  const alphaBoost = 14 + intensity * 10;
  const blobStyle = cssVars({ "--ai-dur": `${1600 / speed}ms` });
  const playState = inView ? "running" : "paused";

  return (
    <span ref={ref} role="status" aria-label={label} className={cn("ai-loader ai-gooey", className)}>
      <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
            <feColorMatrix in="blur" mode="matrix" values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${alphaBoost} -${alphaBoost / 2}`} result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
        <g filter={`url(#${filterId})`}>
          <circle className="ai-goo-blob" cx="60" cy="60" r="22" style={{ ...blobStyle, animationPlayState: playState }} />
          <circle className="ai-goo-blob" cx="60" cy="60" r="16" style={{ ...blobStyle, animationPlayState: playState }} />
        </g>
      </svg>
    </span>
  );
}
