import { TiltCard } from "../../components/cards/tilt-card";
import { PointerSpotlightCard } from "../../components/cards/pointer-spotlight-card";
import { LiftCard } from "../../components/cards/lift-card";
import { BorderBeamCard } from "../../components/cards/border-beam-card";
import { FlipCard } from "../../components/cards/flip-card";
import { num } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

function CardBody({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="bd-card-body">
      <small>{kicker}</small>
      <h3>{title}</h3>
    </div>
  );
}

export const demos: Record<string, DemoFn> = {
  "tilt-card": (s) => (
    <TiltCard strength={num(s, "strength", 0.35)} radius={num(s, "radius", 24)}>
      <CardBody kicker="PROJECT / 2026" title="Hover to tilt" />
    </TiltCard>
  ),
  "pointer-spotlight-card": (s) => (
    <PointerSpotlightCard intensity={num(s, "intensity", 0.6)} radius={num(s, "radius", 24)}>
      <CardBody kicker="SPOTLIGHT" title="Follow the cursor" />
    </PointerSpotlightCard>
  ),
  "lift-card": (s) => (
    <LiftCard duration={num(s, "duration", 400)} radius={num(s, "radius", 24)}>
      <CardBody kicker="LIFT" title="Hover to rise" />
    </LiftCard>
  ),
  "border-beam-card": (s) => (
    <BorderBeamCard speed={num(s, "speed", 1)} duration={num(s, "duration", 4000)} radius={num(s, "radius", 24)}>
      <CardBody kicker="BEAM" title="Circling border" />
    </BorderBeamCard>
  ),
  "flip-card": (s) => (
    <FlipCard
      duration={num(s, "duration", 600)}
      radius={num(s, "radius", 24)}
      front={<CardBody kicker="FRONT" title="Click to flip" />}
      back={<CardBody kicker="BACK" title="Here is the reverse" />}
    />
  ),
};

export default { demos } satisfies DemoModule;
