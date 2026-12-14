"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import "./inputs.css";

export interface FloatingLabelInputProps {
  label: string;
  type?: string;
  className?: string;
  /** Transition duration in ms for the label movement. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  name?: string;
}

/** Text field whose label floats above the value once focused or filled. Pure CSS, no state. */
export function FloatingLabelInput({ label, type = "text", className, duration = 250, radius = 14, name }: FloatingLabelInputProps) {
  const id = `fl-${safeId(useId())}`;
  return (
    <div className={cn("ai-field", className)} style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}>
      {/* placeholder=" " is required: :placeholder-shown uses it to know when the field is empty. */}
      <input id={id} name={name} type={type} placeholder=" " className="ai-field-input" autoComplete="off" />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
