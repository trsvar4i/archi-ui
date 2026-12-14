"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { SAMPLE_FAQ, useAccordion, type AccordionItemData } from "./use-accordion";
import "./accordion.css";

export interface StaggerAccordionProps {
  items?: AccordionItemData[];
  className?: string;
  allowMultiple?: boolean;
  defaultOpen?: number[];
  /** Delay between each sentence of the answer, in ms. */
  stagger?: number;
  /** Duration of each sentence reveal in ms. */
  duration?: number;
}

/** FAQ where the answer is revealed sentence by sentence. */
export function StaggerAccordion({ items = SAMPLE_FAQ, className, allowMultiple = false, defaultOpen = [0], stagger = 60, duration = 400 }: StaggerAccordionProps) {
  const baseId = useId();
  const { isOpen, toggle } = useAccordion(allowMultiple, defaultOpen);
  const reduce = useReducedMotion();

  return (
    <div className={cn("ai-acc", className)} style={cssVars({ "--ai-dur": `${duration}ms` })}>
      {items.map((item, index) => {
        const open = isOpen(index);
        const triggerId = `${baseId}-t${index}`;
        const panelId = `${baseId}-p${index}`;
        // Split the answer into sentences so each one can enter on its own beat.
        const sentences = item.answer.split(/(?<=\.)\s+/);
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
                <span className="ai-plus-icon" aria-hidden="true" style={{ transform: open ? "rotate(135deg)" : undefined }} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: reduce ? 0 : duration / 1000 }}
                  style={{ overflow: "hidden" }}
                >
                  <p className="ai-acc-answer">
                    {sentences.map((sentence, i) => (
                      <motion.span
                        key={sentence}
                        className="ai-stagger-line"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : (i * stagger) / 1000 + 0.05, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {sentence}
                      </motion.span>
                    ))}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
