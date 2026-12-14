"use client";

import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./cards.css";

export interface LiftCardProps {
  children: ReactNode;
  className?: string;
  /** Lift animation duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
}

/** A card that rises and casts a deeper shadow on hover, or when a control inside it has keyboard focus. Pure CSS. */
export function LiftCard({ children, className, duration = 400, radius = 24 }: LiftCardProps) {
  return (
    <div className={cn("ai-card ai-lift", className)} style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}>
      {children}
    </div>
  );
}
