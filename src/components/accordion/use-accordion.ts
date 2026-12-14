import { useCallback, useState } from "react";

export interface AccordionItemData {
  question: string;
  answer: string;
}

/** Shared open/close state for all accordion variants. */
export function useAccordion(allowMultiple: boolean, defaultOpen: number[]) {
  const [open, setOpen] = useState<number[]>(defaultOpen);

  const toggle = useCallback(
    (index: number) => {
      setOpen((current) => {
        if (current.includes(index)) return current.filter((i) => i !== index);
        return allowMultiple ? [...current, index] : [index];
      });
    },
    [allowMultiple],
  );

  return { isOpen: (index: number) => open.includes(index), toggle };
}

export const SAMPLE_FAQ: AccordionItemData[] = [
  {
    question: "Can I use these components in a commercial project?",
    answer: "Components in this library are written for ARCHI UI. Check each entry's license field in the registry before you copy it into a project.",
  },
  {
    question: "Do the animations respect reduced motion?",
    answer: "Yes. Non-essential motion is switched off when the operating system asks for reduced motion. The content stays readable.",
  },
  {
    question: "Do they work on touch screens?",
    answer: "Pointer effects fall back to a static state on touch devices. Buttons, fields and menus stay fully usable with a finger.",
  },
];
