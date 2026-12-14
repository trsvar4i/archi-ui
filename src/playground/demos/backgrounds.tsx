import { Spotlight } from "../../components/backgrounds/spotlight";
import { GridGlow } from "../../components/backgrounds/grid-glow";
import { AuroraBackground } from "../../components/backgrounds/aurora-background";
import { NoiseGradient } from "../../components/backgrounds/noise-gradient";
import { InteractiveDots } from "../../components/backgrounds/interactive-dots";
import { bool, num } from "../../utils/settings";
import type { ReactNode } from "react";
import type { DemoFn, DemoModule } from "./types";

/** Background demos need a full-size stage so the layer has something to cover. */
function Stage({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return <div className={dark ? "bd-bg-stage" : "bd-bg-stage bd-bg-stage--light"}>{children}</div>;
}

function Label({ children }: { children: ReactNode }) {
  return <p className="bd-bg-label">{children}</p>;
}

export const demos: Record<string, DemoFn> = {
  "spotlight": (s) => (
    <Stage>
      <Spotlight intensity={num(s, "intensity", 0.2)} radius={num(s, "radius", 420)} pointer={bool(s, "pointer", true)} />
      <Label>Move across the panel</Label>
    </Stage>
  ),
  "grid-glow": (s) => (
    <Stage>
      <GridGlow density={num(s, "density", 40)} intensity={num(s, "intensity", 0.8)} pointer={bool(s, "pointer", true)} />
      <Label>Grid glow</Label>
    </Stage>
  ),
  "aurora-background": (s) => (
    <Stage>
      <AuroraBackground intensity={num(s, "intensity", 0.6)} speed={num(s, "speed", 1)} />
      <Label>Aurora</Label>
    </Stage>
  ),
  "noise-gradient": (s) => (
    <Stage>
      <NoiseGradient intensity={num(s, "intensity", 0.35)} speed={num(s, "speed", 1)} />
      <Label>Noise gradient</Label>
    </Stage>
  ),
  "interactive-dots": (s) => (
    <Stage>
      <InteractiveDots density={num(s, "density", 18)} intensity={num(s, "intensity", 1)} pointer={bool(s, "pointer", true)} />
      <Label>Push the dots</Label>
    </Stage>
  ),
};

export default { demos } satisfies DemoModule;
