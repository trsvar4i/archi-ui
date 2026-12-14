"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import "./navigation.css";

export interface UnderlineNavProps {
  items?: string[];
  className?: string;
  defaultIndex?: number;
  /** Underline slide duration in ms. */
  duration?: number;
  onChange?: (index: number) => void;
}

/** Navigation with a single accent line that slides under the active item. */
export function UnderlineNav({ items = ["Overview", "Components", "Docs", "Changelog"], className, defaultIndex = 0, duration = 400, onChange }: UnderlineNavProps) {
  const [active, setActive] = useState(defaultIndex);
  const reduce = useReducedMotion();
  const layoutId = `underline-${safeId(useId())}`;

  return (
    <nav aria-label="Sections" className={cn("ai-nav", className)} style={cssVars({ "--ai-radius": "0px" })}>
      <ul style={{ gap: 18 }}>
        {items.map((label, index) => {
          const isActive = index === active;
          return (
            <li key={label}>
              <button
                type="button"
                className="ai-nav-btn"
                style={{ padding: "8px 0", borderRadius: 0 }}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setActive(index);
                  onChange?.(index);
                }}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId={layoutId}
                    className="ai-nav-underline"
                    aria-hidden="true"
                    transition={reduce ? { duration: 0 } : { duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
