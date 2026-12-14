import { SimpleAccordion } from "../../components/accordion/simple-accordion";
import { RotatingPlusAccordion } from "../../components/accordion/rotating-plus-accordion";
import { SplitIndexAccordion } from "../../components/accordion/split-index-accordion";
import { GlowAccordion } from "../../components/accordion/glow-accordion";
import { StaggerAccordion } from "../../components/accordion/stagger-accordion";
import { num } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

export const demos: Record<string, DemoFn> = {
  "simple-accordion": (s) => <SimpleAccordion duration={num(s, "duration", 300)} />,
  "rotating-plus-accordion": (s) => <RotatingPlusAccordion duration={num(s, "duration", 300)} />,
  "split-index-accordion": (s) => <SplitIndexAccordion duration={num(s, "duration", 400)} />,
  "glow-accordion": (s) => <GlowAccordion intensity={num(s, "intensity", 0.6)} duration={num(s, "duration", 300)} />,
  "stagger-accordion": (s) => <StaggerAccordion stagger={num(s, "stagger", 60)} duration={num(s, "duration", 400)} />,
};

export default { demos } satisfies DemoModule;
