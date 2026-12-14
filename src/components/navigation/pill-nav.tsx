"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import "./navigation.css";

export interface PillNavProps {
  items?: string[];
  className?: string;
  /** Index of the item active on first render. */
  defaultIndex?: number;
  /** Pill slide duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  /** Called with the new index when the user chooses an item. */
  onChange?: (index: number) => void;
}

/** Navigation whose active pill slides between items. Arrow keys are not captured; each item is a normal button. */
export function PillNav({ items = ["Home", "Work", "About", "Contact"], className, defaultIndex = 0, duration = 400, radius = 999, onChange }: PillNavProps) {
  const [active, setActive] = useState(defaultIndex);
  const reduce = useReducedMotion();
  const layoutId = `pill-${safeId(useId())}`;

  return (
    <nav aria-label="Primary" className={cn("ai-nav ai-pill-nav", className)} style={cssVars({ "--ai-radius": `${radius}px` })}>
      <ul>
        {items.map((label, index) => {
          const isActive = index === active;
          return (
            <li key={label}>
              <button
                type="button"
                className="ai-nav-btn"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setActive(index);
                  onChange?.(index);
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId={layoutId}
                    className="ai-nav-bg"
                    transition={reduce ? { duration: 0 } : { duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />
                )}
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
