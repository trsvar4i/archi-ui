"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./cards.css";

export interface PointerSpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Glow opacity when hovered, 0 to 1. */
  intensity?: number;
  /** Corner radius in px. */
  radius?: number;
}

/** A card with a glow that follows the cursor. Writes CSS variables directly, so pointer moves do not re-render React. */
export function PointerSpotlightCard({ children, className, intensity = 0.6, radius = 24 }: PointerSpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--ai-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--ai-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      className={cn("ai-card ai-spot", className)}
      style={cssVars({ "--ai-intensity": intensity, "--ai-radius": `${radius}px` })}
      onPointerMove={handleMove}
    >
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
