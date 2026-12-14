"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { SAMPLE_FAQ, useAccordion, type AccordionItemData } from "./use-accordion";
import "./accordion.css";

export interface RotatingPlusAccordionProps {
  items?: AccordionItemData[];
  className?: string;
  allowMultiple?: boolean;
  defaultOpen?: number[];
  /** Rotation and height duration in ms. */
  duration?: number;
}

/** FAQ where a plus sign turns into a cross as the panel opens. Height uses the grid-row transition. */
export function RotatingPlusAccordion({ items = SAMPLE_FAQ, className, allowMultiple = false, defaultOpen = [], duration = 300 }: RotatingPlusAccordionProps) {
  const baseId = useId();
  const { isOpen, toggle } = useAccordion(allowMultiple, defaultOpen);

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
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <span className="ai-plus-icon" aria-hidden="true" />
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
