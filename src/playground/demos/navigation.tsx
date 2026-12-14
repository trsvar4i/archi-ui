import { PillNav } from "../../components/navigation/pill-nav";
import { UnderlineNav } from "../../components/navigation/underline-nav";
import { HoverNav } from "../../components/navigation/hover-nav";
import { FloatingDock } from "../../components/navigation/floating-dock";
import { RevealMenu } from "../../components/navigation/reveal-menu";
import { num } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

export const demos: Record<string, DemoFn> = {
  "pill-nav": (s) => <PillNav duration={num(s, "duration", 400)} radius={num(s, "radius", 999)} />,
  "underline-nav": (s) => <UnderlineNav duration={num(s, "duration", 400)} />,
  "hover-nav": (s) => <HoverNav duration={num(s, "duration", 250)} />,
  "floating-dock": (s) => <FloatingDock scale={num(s, "scale", 1.6)} radius={num(s, "radius", 22)} />,
  "reveal-menu": (s) => <RevealMenu duration={num(s, "duration", 600)} stagger={num(s, "stagger", 70)} />,
};

export default { demos } satisfies DemoModule;
