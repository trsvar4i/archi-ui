"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import "./text.css";

export interface TypewriterTextProps {
  /** One phrase, or several phrases to cycle through. */
  text: string | string[];
  className?: string;
  /** Typing speed multiplier. 1 types about 14 characters per second. */
  speed?: number;
  /** Keep cycling through phrases when there is more than one. */
  loop?: boolean;
}

const SEPARATOR = "\u0001";

/** Types a phrase character by character with a blinking caret. Reduced motion shows the first phrase in full. */
export function TypewriterText({ text, className, speed = 1, loop = true }: TypewriterTextProps) {
  const reduce = useReducedMotion();
  // Use a string key so an array literal passed on every render does not restart the effect.
  const key = Array.isArray(text) ? text.join(SEPARATOR) : text;
  const phrases = useMemo(() => key.split(SEPARATOR), [key]);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const current = phrases[phraseIndex % phrases.length] ?? "";
  const cycles = phrases.length > 1 && loop;

  useEffect(() => {
    if (reduce) return;
    let timer: number | undefined;
    const typeStep = 70 / speed;

    if (!deleting) {
      if (length < current.length) {
        timer = window.setTimeout(() => setLength((n) => n + 1), typeStep);
      } else if (cycles) {
        timer = window.setTimeout(() => setDeleting(true), 1500);
      }
    } else if (length > 0) {
      timer = window.setTimeout(() => setLength((n) => n - 1), typeStep / 2);
    } else {
      setDeleting(false);
      setPhraseIndex((i) => i + 1);
    }
    return () => window.clearTimeout(timer);
  }, [length, deleting, current, cycles, speed, reduce]);

  const shown = reduce ? phrases[0] ?? "" : current.slice(0, length);

  return (
    <span className={cn(className)} style={{ display: "inline-block", minHeight: "1.2em" }}>
      <span>{shown}</span>
      <span className="ai-caret" aria-hidden="true" />
    </span>
  );
}
