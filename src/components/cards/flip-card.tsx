"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./cards.css";

export interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  className?: string;
  /** Flip duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  /** Accessible name for the control. */
  label?: string;
}

/** A card that flips to reveal its back on click, Enter or Space. Works the same with mouse, touch and keyboard. */
export function FlipCard({ front, back, className, duration = 600, radius = 24, label = "Flip card" }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setFlipped((value) => !value);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={label}
      className={cn("ai-flip", className)}
      style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}
      onClick={() => setFlipped((value) => !value)}
      onKeyDown={handleKeyDown}
    >
      <div className={cn("ai-flip-inner", flipped && "is-flipped")}>
        <div className="ai-flip-face ai-flip-front">{front}</div>
        <div className="ai-flip-face ai-flip-back" aria-hidden={!flipped}>
          {back}
        </div>
      </div>
    </div>
  );
}
