"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./cards.css";

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt, 0 (flat) to 1 (about 20 degrees). */
  strength?: number;
  /** Corner radius in px. */
  radius?: number;
}

/** A card that tilts in 3D toward the pointer and shows a soft glare. Touch input keeps it flat. */
export function TiltCard({ children, className, strength = 0.35, radius = 24 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const glareOpacity = useMotionValue(0);
  const maxDeg = strength * 20;
  const rotateX = useSpring(useTransform(my, [0, 1], [maxDeg, -maxDeg]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxDeg, maxDeg]), { stiffness: 180, damping: 20 });
  const glareX = useTransform(mx, (v) => `${v * 100}%`);
  const glareY = useTransform(my, (v) => `${v * 100}%`);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((event.clientX - rect.left) / rect.width);
    my.set((event.clientY - rect.top) / rect.height);
    glareOpacity.set(1);
  };

  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("ai-card ai-tilt", className)}
      style={{ rotateX, rotateY, transformPerspective: 900, ...cssVars({ "--ai-radius": `${radius}px` }) }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <motion.span
        className="ai-tilt-glare"
        aria-hidden="true"
        style={{ opacity: glareOpacity, background: undefined, ["--ai-x" as string]: glareX, ["--ai-y" as string]: glareY }}
      />
      {children}
    </motion.div>
  );
}
