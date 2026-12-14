"use client";

import type { CSSProperties } from "react";
import { cn } from "../../utils/cn";
import { useInView } from "../../utils/useInView";
import "./loaders.css";

export interface LatticeLoaderProps {
  className?: string;
  /** Cells per row and column. */
  density?: number;
  /** Wave speed multiplier. */
  speed?: number;
  /** Accessible label announced to assistive technology. */
  label?: string;
}

/** A square lattice that pulses in a diagonal wave. Paused while off screen. */
export function LatticeLoader({ className, density = 3, speed = 1, label = "Loading" }: LatticeLoaderProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const size = Math.min(8, Math.max(2, Math.round(density)));
  const cells = Array.from({ length: size * size }, (_, index) => {
    const row = Math.floor(index / size);
    const col = index % size;
    return row + col;
  });
  const gridStyle: CSSProperties = {
    gridTemplateColumns: `repeat(${size}, 14px)`,
  };

  return (
    <span ref={ref} role="status" aria-label={label} className={cn("ai-loader ai-lattice", className)} style={gridStyle}>
      {cells.map((diagonal, index) => (
        <span
          key={index}
          className="ai-lattice-cell"
          aria-hidden="true"
          style={{
            animationDelay: `${(-diagonal * 150) / speed}ms`,
            animationDuration: `${1200 / speed}ms`,
            animationPlayState: inView ? "running" : "paused",
          }}
        />
      ))}
    </span>
  );
}
