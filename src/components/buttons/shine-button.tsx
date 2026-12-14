"use client";

import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./buttons.css";

export interface ShineButtonProps {
  children: ReactNode;
  className?: string;
  /** Sweep duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  onClick?: () => void;
}

/** A button with a light band that sweeps across on hover and keyboard focus. Pure CSS. */
export function ShineButton({ children, className, duration = 700, radius = 999, onClick }: ShineButtonProps) {
  return (
    <button
      type="button"
      className={cn("ai-btn ai-shine", className)}
      style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
