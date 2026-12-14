import { MagneticButton } from "../../components/buttons/magnetic-button";
import { ShineButton } from "../../components/buttons/shine-button";
import { RippleButton } from "../../components/buttons/ripple-button";
import { SlideIconButton } from "../../components/buttons/slide-icon-button";
import { PulseCtaButton } from "../../components/buttons/pulse-cta-button";
import { num } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

export const demos: Record<string, DemoFn> = {
  "magnetic-button": (s) => (
    <MagneticButton strength={num(s, "strength", 0.3)} radius={num(s, "radius", 999)}>
      Move near me
    </MagneticButton>
  ),
  "shine-button": (s) => (
    <ShineButton duration={num(s, "duration", 700)} radius={num(s, "radius", 999)}>
      Hover to shine
    </ShineButton>
  ),
  "ripple-button": (s) => (
    <RippleButton duration={num(s, "duration", 600)} radius={num(s, "radius", 999)}>
      Click for a ripple
    </RippleButton>
  ),
  "slide-icon-button": (s) => (
    <SlideIconButton duration={num(s, "duration", 500)} radius={num(s, "radius", 999)}>
      Get started
    </SlideIconButton>
  ),
  "pulse-cta-button": (s) => (
    <PulseCtaButton scale={num(s, "scale", 1.6)} duration={num(s, "duration", 1600)} radius={num(s, "radius", 999)}>
      Start free
    </PulseCtaButton>
  ),
};

export default { demos } satisfies DemoModule;
