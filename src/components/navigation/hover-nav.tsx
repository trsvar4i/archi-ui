"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars, safeId } from "../../utils/cssVars";
import "./navigation.css";

export interface HoverNavProps {
  items?: string[];
  className?: string;
  /** Highlight slide duration in ms. */
  duration?: number;
  onChange?: (index: number) => void;
}

/** Navigation where a highlight follows the hovered or focused item. The highlight is shared via layoutId. */
export function HoverNav({ items = ["Home", "Pricing", "Blog", "Support"], className, duration = 250, onChange }: HoverNavProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();
  const layoutId = `hover-${safeId(useId())}`;

  return (
    <nav aria-label="Secondary" className={cn("ai-nav", className)} style={cssVars({ "--ai-radius": "10px" })} onPointerLeave={() => setHovered(null)}>
      <ul>
        {items.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              className="ai-nav-btn"
              style={{ color: index === current ? "var(--ai-fg)" : undefined }}
              aria-current={index === current ? "page" : undefined}
              onPointerEnter={() => setHovered(index)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(null)}
              onClick={() => {
                setCurrent(index);
                onChange?.(index);
              }}
            >
              {hovered === index && (
                <motion.span
                  layoutId={layoutId}
                  className="ai-nav-bg"
                  aria-hidden="true"
                  transition={reduce ? { duration: 0 } : { duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
