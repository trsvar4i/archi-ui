"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import "./text.css";

export type RevealDirection = "up" | "down" | "left" | "right";

export interface FadeUpTextProps {
  children: ReactNode;
  className?: string;
  /** Delay before the animation starts, in ms. */
  delay?: number;
  /** Speed multiplier. 2 finishes twice as fast. */
  speed?: number;
  /** Direction the text travels from. */
  direction?: RevealDirection;
  /** Distance travelled in px. */
  distance?: number;
}

const OFFSETS: Record<RevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
};

/** Fades and slides a block into view once it enters the viewport. */
export function FadeUpText({ children, className, delay = 0, speed = 1, direction = "up", distance = 24 }: FadeUpTextProps) {
  const reduce = useReducedMotion();
  const offset = OFFSETS[direction];
  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : { opacity: 0, x: offset.x * distance, y: offset.y * distance }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 / speed, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
