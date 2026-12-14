import { FloatingLabelInput } from "../../components/inputs/floating-label-input";
import { GlowFocusInput } from "../../components/inputs/glow-focus-input";
import { UnderlineDrawInput } from "../../components/inputs/underline-draw-input";
import { MorphSearchInput } from "../../components/inputs/morph-search-input";
import { RotatingPlaceholderInput } from "../../components/inputs/rotating-placeholder-input";
import { num } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

export const demos: Record<string, DemoFn> = {
  "floating-label-input": (s) => (
    <FloatingLabelInput label="Full name" duration={num(s, "duration", 250)} radius={num(s, "radius", 14)} />
  ),
  "glow-focus-input": (s) => (
    <GlowFocusInput
      label="Email"
      intensity={num(s, "intensity", 0.8)}
      duration={num(s, "duration", 400)}
      radius={num(s, "radius", 16)}
    />
  ),
  "underline-draw-input": (s) => <UnderlineDrawInput label="Name" duration={num(s, "duration", 600)} />,
  "morph-search-input": (s) => <MorphSearchInput duration={num(s, "duration", 500)} radius={num(s, "radius", 999)} />,
  "rotating-placeholder-input": (s) => (
    <RotatingPlaceholderInput speed={num(s, "speed", 1)} radius={num(s, "radius", 999)} />
  ),
};

export default { demos } satisfies DemoModule;
