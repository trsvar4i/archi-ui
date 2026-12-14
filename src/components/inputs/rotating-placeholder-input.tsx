"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./inputs.css";

export interface RotatingPlaceholderInputProps {
  /** Hints that cycle while the field is empty. */
  words?: string[];
  className?: string;
  /** Rotation speed multiplier. 1 changes the hint every 2.2 s. */
  speed?: number;
  /** Corner radius in px. */
  radius?: number;
  "aria-label"?: string;
}

const DEFAULT_WORDS = ["Find a button", "Search for a loader", "Try a 3D card", "Browse backgrounds"];

/** Input whose placeholder rotates through several hints. Stops rotating once the user types. */
export function RotatingPlaceholderInput({
  words = DEFAULT_WORDS,
  className,
  speed = 1,
  radius = 999,
  "aria-label": ariaLabel = "Search the library",
}: RotatingPlaceholderInputProps) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const reduce = useReducedMotion();
  const count = Math.max(words.length, 1);

  useEffect(() => {
    if (value || reduce || count < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 2200 / speed);
    return () => window.clearInterval(timer);
  }, [value, reduce, speed, count]);

  return (
    <div className={cn("ai-rot", className)} style={cssVars({ "--ai-radius": `${radius}px` })}>
      <input
        className="ai-rot-input"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-label={ariaLabel}
        autoComplete="off"
      />
      {!value && (
        <div className="ai-rot-ghost" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              style={{ display: "block" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 / speed, ease: [0.22, 1, 0.36, 1] }}
            >
              {words[index] ?? ""}
            </motion.span>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
