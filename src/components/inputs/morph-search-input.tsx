"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./inputs.css";

export interface MorphSearchInputProps {
  placeholder?: string;
  className?: string;
  /** Expand/collapse duration in ms. */
  duration?: number;
  /** Corner radius in px. */
  radius?: number;
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="9" cy="9" r="6" />
      <path d="M13.5 13.5 17 17" />
    </svg>
  );
}

/** A search control that morphs from an icon button into an open field. Escape collapses it. */
export function MorphSearchInput({ placeholder = "Search components", className, duration = 500, radius = 999 }: MorphSearchInputProps) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();
  const panelId = useId();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
    }
  };

  return (
    <motion.div
      id={panelId}
      className={cn("ai-morph", className)}
      style={cssVars({ "--ai-radius": `${radius}px`, "--ai-dur": `${duration}ms` })}
      initial={false}
      animate={{ width: open ? 280 : 48 }}
      transition={reduce ? { duration: 0 } : { duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className="ai-morph-btn"
        aria-label={open ? "Close search" : "Open search"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <SearchIcon />
      </button>
      <input
        ref={inputRef}
        type="search"
        className="ai-morph-input"
        placeholder={placeholder}
        aria-label="Search"
        tabIndex={open ? 0 : -1}
        style={{ opacity: open ? 1 : 0 }}
      />
    </motion.div>
  );
}
