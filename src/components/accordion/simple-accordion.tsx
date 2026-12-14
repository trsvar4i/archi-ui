"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { SAMPLE_FAQ, useAccordion, type AccordionItemData } from "./use-accordion";
import "./accordion.css";

export interface SimpleAccordionProps {
  items?: AccordionItemData[];
  className?: string;
  /** Allow several panels open at the same time. */
  allowMultiple?: boolean;
  /** Indexes open on first render. */
  defaultOpen?: number[];
  /** Height animation duration in ms. */
  duration?: number;
}

/** Classic FAQ: a chevron rotates and the answer height animates. Fully keyboard operable. */
export function SimpleAccordion({ items = SAMPLE_FAQ, className, allowMultiple = false, defaultOpen = [0], duration = 300 }: SimpleAccordionProps) {
  const baseId = useId();
  const { isOpen, toggle } = useAccordion(allowMultiple, defaultOpen);
  const reduce = useReducedMotion();

  return (
    <div className={cn("ai-acc", className)} style={cssVars({ "--ai-dur": `${duration}ms` })}>
      {items.map((item, index) => {
        const open = isOpen(index);
        const triggerId = `${baseId}-t${index}`;
        const panelId = `${baseId}-p${index}`;
        return (
          <div key={item.question} className={cn("ai-acc-item", open && "is-open")}>
            <h3 className="ai-acc-heading">
              <button
                id={triggerId}
                type="button"
                className="ai-acc-trigger"
                aria-expanded={open}
                aria-controls={open ? panelId : undefined}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <span className="ai-acc-chev" aria-hidden="true">
                  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 5l4 4 4-4" />
                  </svg>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={reduce ? { duration: 0 } : { duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <p className="ai-acc-answer">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
