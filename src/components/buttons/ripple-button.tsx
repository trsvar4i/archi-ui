"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./buttons.css";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export interface RippleButtonProps {
  children: ReactNode;
  className?: string;
  /** Ripple animation duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
  onClick?: () => void;
}

/** A button that spawns a ripple from the click point. Keyboard activation ripples from the centre. */
export function RippleButton({ children, className, duration = 600, radius = 999, onClick }: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);

  // Clear pending timers when the component unmounts.
  useEffect(() => {
    const active = timers.current;
    return () => active.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const fromKeyboard = event.detail === 0;
    const x = fromKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = fromKeyboard ? rect.height / 2 : event.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 2.4;
    const id = nextId.current++;

    setRipples((current) => [...current, { id, x, y, size }]);
    const timer = window.setTimeout(() => {
      setRipples((current) => current.filter((ripple) => ripple.id !== id));
      timers.current = timers.current.filter((t) => t !== timer);
    }, duration);
    timers.current.push(timer);
    onClick?.();
  };

  return (
    <button
      type="button"
      className={cn("ai-btn ai-ripple", className)}
      style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-radius": `${radius}px` })}
      onClick={handleClick}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="ai-ripple-dot"
          aria-hidden="true"
          style={{ left: ripple.x, top: ripple.y, width: ripple.size, height: ripple.size }}
        />
      ))}
      <span style={{ position: "relative" }}>{children}</span>
    </button>
  );
}
