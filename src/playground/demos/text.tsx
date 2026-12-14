import { FadeUpText, type RevealDirection } from "../../components/text/fade-up-text";
import { BlurRevealText } from "../../components/text/blur-reveal-text";
import { SplitLettersText } from "../../components/text/split-letters-text";
import { GradientSweepText } from "../../components/text/gradient-sweep-text";
import { TypewriterText } from "../../components/text/typewriter-text";
import { num, str } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

const HEADLINE = "Ideas should move.";

export const demos: Record<string, DemoFn> = {
  "fade-up-text": (s) => (
    <FadeUpText
      className="bd-display"
      speed={num(s, "speed", 1)}
      delay={num(s, "delay", 0)}
      direction={str(s, "direction", "up") as RevealDirection}
    >
      {HEADLINE}
    </FadeUpText>
  ),
  "blur-reveal-text": (s) => (
    <BlurRevealText
      className="bd-display"
      text="Words come into focus"
      blur={num(s, "blur", 12)}
      stagger={num(s, "stagger", 60)}
      speed={num(s, "speed", 1)}
      delay={num(s, "delay", 0)}
    />
  ),
  "split-letters-text": (s) => (
    <SplitLettersText
      className="bd-display"
      text="Letter by letter"
      stagger={num(s, "stagger", 40)}
      speed={num(s, "speed", 1)}
      delay={num(s, "delay", 0)}
      direction={str(s, "direction", "up") === "down" ? "down" : "up"}
    />
  ),
  "gradient-sweep-text": (s) => (
    <GradientSweepText className="bd-display" speed={num(s, "speed", 1)} duration={num(s, "duration", 3000)}>
      Gradient sweep
    </GradientSweepText>
  ),
  "typewriter-text": (s) => (
    <TypewriterText
      className="bd-display"
      text={["Build interfaces", "Ship faster", "Animate with care"]}
      speed={num(s, "speed", 1)}
    />
  ),
};

export default { demos } satisfies DemoModule;
