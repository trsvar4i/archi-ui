"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useSpring } from "motion/react";
import { cn } from "../../utils/cn";
import "./backgrounds.css";

export interface SpotlightProps {
  className?: string;
  /** Strength of the light, 0 to 1. */
  intensity?: number;
  /** Radius of the light in px. */
  radius?: number;
  /** When false the light stays in the centre instead of following the pointer. */
  pointer?: boolean;
}

/** A soft radial light that follows the pointer over its parent. Reduced motion pins it to the centre. */
export function Spotlight({ className, intensity = 0.2, radius = 420, pointer = true }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(50, { stiffness: 120, damping: 24 });
  const y = useSpring(50, { stiffness: 120, damping: 24 });
  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${x}% ${y}%, color-mix(in srgb, currentColor ${Math.round(intensity * 100)}%, transparent), transparent 70%)`;

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || !pointer || reduce) return;
    const handle = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      x.set(((event.clientX - rect.left) / rect.width) * 100);
      y.set(((event.clientY - rect.top) / rect.height) * 100);
    };
    host.addEventListener("pointermove", handle);
    return () => host.removeEventListener("pointermove", handle);
  }, [pointer, reduce, x, y]);

  return <motion.div ref={ref} aria-hidden="true" className={cn("ai-bg", className)} style={{ background, color: "#ffffff" }} />;
}
