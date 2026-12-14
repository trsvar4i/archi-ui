"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import "./text.css";

export interface SplitLettersTextProps {
  text: string;
  className?: string;
  /** Delay between letters in ms. */
  stagger?: number;
  /** Speed multiplier. */
  speed?: number;
  /** Delay before the first letter, in ms. */
  delay?: number;
  /** Direction letters rise from: up or down. */
  direction?: "up" | "down";
}

/** Each letter enters on its own beat, creating a wave across the headline. */
export function SplitLettersText({ text, className, stagger = 40, speed = 1, delay = 0, direction = "up" }: SplitLettersTextProps) {
  const reduce = useReducedMotion();
  const sign = direction === "up" ? 1 : -1;
  return (
    <span className={cn(className)} style={{ display: "inline-block" }} aria-label={text}>
      {Array.from(text).map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="ai-letter"
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: `${sign * 0.7}em` }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 / speed, delay: delay / 1000 + (i * stagger) / 1000 / speed, ease: [0.22, 1, 0.36, 1] }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}
