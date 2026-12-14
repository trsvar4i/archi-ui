"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { SAMPLE_FAQ, useAccordion, type AccordionItemData } from "./use-accordion";
import "./accordion.css";

export interface GlowAccordionProps {
  items?: AccordionItemData[];
  className?: string;
  allowMultiple?: boolean;
  defaultOpen?: number[];
  /** Strength of the accent halo on the open item, 0 to 1. */
  intensity?: number;
  /** Transition duration in ms. */
  duration?: number;
}

/** FAQ whose open item lifts onto a card with an accent glow. */
export function GlowAccordion({ items = SAMPLE_FAQ, className, allowMultiple = false, defaultOpen = [0], intensity = 0.6, duration = 300 }: GlowAccordionProps) {
  const baseId = useId();
  const { isOpen, toggle } = useAccordion(allowMultiple, defaultOpen);

  return (
    <div
      className={cn("ai-acc", className)}
      style={cssVars({ "--ai-dur": `${duration}ms`, "--ai-intensity": intensity })}
    >
      {items.map((item, index) => {
        const open = isOpen(index);
        const triggerId = `${baseId}-t${index}`;
        const panelId = `${baseId}-p${index}`;
        return (
          <div key={item.question} className={cn("ai-acc-item", "ai-glow-item", open && "is-open")}>
            <h3 className="ai-acc-heading">
              <button
                id={triggerId}
                type="button"
                className="ai-acc-trigger"
                aria-expanded={open}
                aria-controls={panelId}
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
            <div className={cn("ai-acc-panel", open && "is-open")}>
              <div id={panelId} role="region" aria-labelledby={triggerId} inert={!open}>
                <p className="ai-acc-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
