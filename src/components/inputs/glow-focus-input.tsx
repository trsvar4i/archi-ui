"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import "./inputs.css";

export interface GlowFocusInputProps {
  label: string;
  placeholder?: string;
  className?: string;
  /** Glow strength when focused, 0 to 1. */
  intensity?: number;
  /** Glow fade duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
}

/** Text field that gets a soft accent halo while focused. */
export function GlowFocusInput({ label, placeholder = "you@example.com", className, intensity = 0.8, duration = 400, radius = 16 }: GlowFocusInputProps) {
  const id = `gf-${safeId(useId())}`;
  return (
    <div
      className={cn("ai-glow", className)}
      style={cssVars({ "--ai-intensity": intensity, "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}
    >
      <label htmlFor={id} className="ai-sr-only">
        {label}
      </label>
      <input id={id} type="email" placeholder={placeholder} className="ai-glow-input" autoComplete="email" />
    </div>
  );
}
