"use client";

import { useId } from "react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import { SAMPLE_FAQ, useAccordion, type AccordionItemData } from "./use-accordion";
import "./accordion.css";

export interface SplitIndexAccordionProps {
  items?: AccordionItemData[];
  className?: string;
  allowMultiple?: boolean;
  defaultOpen?: number[];
  /** Height duration in ms. */
  duration?: number;
}

/** Editorial FAQ: numbered index on the left, question and answer on the right. */
export function SplitIndexAccordion({ items = SAMPLE_FAQ, className, allowMultiple = false, defaultOpen = [0], duration = 400 }: SplitIndexAccordionProps) {
  const baseId = useId();
  const { isOpen, toggle } = useAccordion(allowMultiple, defaultOpen);

  return (
    <div className={cn("ai-acc", "ai-split", className)} style={cssVars({ "--ai-dur": `${duration}ms` })}>
      {items.map((item, index) => {
        const open = isOpen(index);
        const triggerId = `${baseId}-t${index}`;
        const panelId = `${baseId}-p${index}`;
        return (
          <div key={item.question} className={cn("ai-split-item", open && "is-open")}>
            <span className="ai-split-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="ai-acc-heading">
                <button
                  id={triggerId}
                  type="button"
                  className="ai-acc-trigger"
                  style={{ paddingLeft: 0 }}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                >
                  {item.question}
                </button>
              </h3>
              <div className={cn("ai-acc-panel", open && "is-open")}>
                <div id={panelId} role="region" aria-labelledby={triggerId} inert={!open}>
                  <p className="ai-acc-answer" style={{ paddingLeft: 0 }}>
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
