"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { useInView } from "../../utils/useInView";
import "./buttons.css";

export interface PulseCtaButtonProps {
  children: ReactNode;
  className?: string;
  /** Size the ring grows to, as a multiple of the button. */
  scale?: number;
  /** One pulse cycle in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  onClick?: () => void;
}

/** A primary call-to-action with a ring that repeats. The animation pauses while the button is off screen. */
export function PulseCtaButton({ children, className, scale = 1.6, duration = 1600, radius = 999, onClick }: PulseCtaButtonProps) {
  const [ref, inView] = useInView<HTMLButtonElement>();
  const style: CSSProperties = {
    ...cssVars({
      "--ai-scale": scale,
      "--ai-dur": `${duration}ms`,
      "--ai-radius": `${radius}px`,
    }),
    animationPlayState: inView ? "running" : "paused",
  };

  return (
    <button ref={ref} type="button" className={cn("ai-btn ai-pulse", className)} style={style} onClick={onClick}>
      {children}
    </button>
  );
}
