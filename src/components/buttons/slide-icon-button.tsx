"use client";

import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./buttons.css";

export interface SlideIconButtonProps {
  children: ReactNode;
  className?: string;
  /** Slide transition duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  onClick?: () => void;
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

/** A button whose label slides up and whose arrow slides in on hover. The label is duplicated for the animation; the copy is hidden from assistive tech. */
export function SlideIconButton({ children, className, duration = 500, radius = 999, onClick }: SlideIconButtonProps) {
  return (
    <button
      type="button"
      className={cn("ai-btn ai-slide", className)}
      style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}
      onClick={onClick}
    >
      <span className="ai-slide-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="ai-slide-icon" aria-hidden="true">
        <ArrowIcon />
        <ArrowIcon />
      </span>
    </button>
  );
}
