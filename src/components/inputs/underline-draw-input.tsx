"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import "./inputs.css";

export interface UnderlineDrawInputProps {
  label: string;
  placeholder?: string;
  className?: string;
  /** Underline draw duration in ms. */
  duration?: number;
}

/** Minimal field: an accent underline draws across the bottom when focused. */
export function UnderlineDrawInput({ label, placeholder = "Your name", className, duration = 600 }: UnderlineDrawInputProps) {
  const id = `ud-${safeId(useId())}`;
  return (
    <div className={cn("ai-underline", className)} style={cssVars({ "--ai-dur": `${duration}ms` })}>
      <label htmlFor={id} className="ai-sr-only">
        {label}
      </label>
      <input id={id} type="text" placeholder={placeholder} className="ai-underline-input" autoComplete="name" />
    </div>
  );
}
