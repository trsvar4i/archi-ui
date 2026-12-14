import { LatticeLoader } from "../../components/loaders/lattice-loader";
import { GooeyLoader } from "../../components/loaders/gooey-loader";
import { WaveSpinner } from "../../components/loaders/wave-spinner";
import { OrbitLoader } from "../../components/loaders/orbit-loader";
import { TextDotsLoader } from "../../components/loaders/text-dots-loader";
import { num } from "../../utils/settings";
import type { DemoFn, DemoModule } from "./types";

export const demos: Record<string, DemoFn> = {
  "lattice-loader": (s) => <LatticeLoader density={num(s, "density", 4)} speed={num(s, "speed", 1)} />,
  "gooey-loader": (s) => <GooeyLoader speed={num(s, "speed", 1)} intensity={num(s, "intensity", 0.5)} />,
  "wave-spinner": (s) => <WaveSpinner speed={num(s, "speed", 1)} scale={num(s, "scale", 1)} />,
  "orbit-loader": (s) => <OrbitLoader density={num(s, "density", 6)} speed={num(s, "speed", 1)} />,
  "text-dots-loader": (s) => <TextDotsLoader speed={num(s, "speed", 1)} />,
};

export default { demos } satisfies DemoModule;
