"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./buttons.css";

export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  /** How strongly the button is pulled toward the pointer, 0 (off) to 1. */
  strength?: number;
  /** Corner radius in px. */
  radius?: number;
  onClick?: () => void;
}

/** A button that drifts toward the pointer while it hovers near it. Touch input is ignored. */
export function MagneticButton({ children, className, strength = 0.3, radius = 999, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 18 });
  const y = useSpring(0, { stiffness: 220, damping: 18 });

  const handleMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduce || event.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength * 0.5);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength * 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className={cn("ai-btn ai-magnetic", className)}
      style={{ x, y, ...cssVars({ "--ai-radius": `${radius}px` }) }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
