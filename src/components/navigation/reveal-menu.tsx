"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./navigation.css";

export interface RevealMenuProps {
  links?: string[];
  className?: string;
  /** Circle reveal duration in ms. */
  duration?: number;
  /** Delay between links in ms. */
  stagger?: number;
}

/**
 * A menu toggle that opens a circular full-stage overlay. Escape closes it and focus returns to the toggle.
 * The overlay fills its nearest positioned ancestor, so place this inside a `position: relative` container.
 */
export function RevealMenu({ links = ["Work", "About", "Journal", "Contact"], className, duration = 600, stagger = 70 }: RevealMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault(); // Demo links do not navigate.
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <div className={cn("ai-reveal", className)} style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}>
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            id={menuId}
            role="region"
            aria-label="Site menu"
            className="ai-reveal-menu"
            style={{ pointerEvents: "auto", ...cssVars({ "--ai-dur": `${duration}ms` }) }}
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0px at calc(100% - 40px) 40px)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0px at calc(100% - 40px) 40px)" }}
            transition={{ duration: reduce ? 0.01 : duration / 1000, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {links.map((label, i) => (
                <motion.li
                  key={label}
                  initial={reduce ? false : { y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduce ? 0 : 0.25 + (i * stagger) / 1000, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a href="#" ref={i === 0 ? firstLinkRef : undefined} onClick={handleLinkClick}>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <div style={{ position: "absolute", top: 16, right: 16, pointerEvents: "auto" }}>
        <button
          ref={toggleRef}
          type="button"
          className="ai-reveal-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="ai-reveal-bars" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
    </div>
  );
}
