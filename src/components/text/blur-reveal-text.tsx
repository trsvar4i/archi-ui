"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import "./text.css";

export interface BlurRevealTextProps {
  text: string;
  className?: string;
  /** Starting blur in px. */
  blur?: number;
  /** Delay between words in ms. */
  stagger?: number;
  /** Speed multiplier. */
  speed?: number;
  /** Delay before the first word, in ms. */
  delay?: number;
}

/** Words come into focus one after another, moving up as the blur clears. */
export function BlurRevealText({ text, className, blur = 12, stagger = 60, speed = 1, delay = 0 }: BlurRevealTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={cn(className)} style={{ display: "inline-block" }}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <motion.span
            className="ai-text-word"
            initial={reduce ? false : { opacity: 0, y: 14, filter: `blur(${blur}px)` }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7 / speed, delay: delay / 1000 + (i * stagger) / 1000 / speed, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
