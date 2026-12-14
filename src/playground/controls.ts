import type { ControlRef, RegistryEntry } from "../registry/types";
import type { Settings } from "../utils/settings";

export type ControlDef =
  | { key: string; label: string; type: "range"; min: number; max: number; step: number; default: number; unit?: string }
  | { key: string; label: string; type: "select"; options: string[]; default: string }
  | { key: string; label: string; type: "toggle"; default: boolean };

/** Shared settings. Each registry entry picks the ones it supports and may override defaults and ranges. */
const SHARED: Record<string, ControlDef> = {
  speed: { key: "speed", label: "Speed", type: "range", min: 0.25, max: 3, step: 0.05, default: 1, unit: "×" },
  delay: { key: "delay", label: "Delay", type: "range", min: 0, max: 1000, step: 10, default: 0, unit: "ms" },
  direction: { key: "direction", label: "Direction", type: "select", options: ["up", "down", "left", "right"], default: "up" },
  blur: { key: "blur", label: "Blur", type: "range", min: 0, max: 24, step: 1, default: 12, unit: "px" },
  stagger: { key: "stagger", label: "Stagger", type: "range", min: 0, max: 200, step: 5, default: 60, unit: "ms" },
  strength: { key: "strength", label: "Strength", type: "range", min: 0, max: 1, step: 0.05, default: 0.3 },
  scale: { key: "scale", label: "Scale", type: "range", min: 0.8, max: 2, step: 0.05, default: 1.5, unit: "×" },
  radius: { key: "radius", label: "Radius", type: "range", min: 0, max: 999, step: 1, default: 16, unit: "px" },
  duration: { key: "duration", label: "Duration", type: "range", min: 100, max: 4000, step: 50, default: 600, unit: "ms" },
  density: { key: "density", label: "Density", type: "range", min: 2, max: 40, step: 1, default: 18 },
  intensity: { key: "intensity", label: "Intensity", type: "range", min: 0, max: 1, step: 0.05, default: 0.5 },
  pointer: { key: "pointer", label: "Pointer interaction", type: "toggle", default: true },
};

/** Merges a registry control reference with the shared definition. */
export function resolveControl(ref: ControlRef): ControlDef {
  const base = SHARED[ref.key];
  if (!base) throw new Error(`Unknown control "${ref.key}"`);
  if (base.type === "range") {
    return {
      ...base,
      label: ref.label ?? base.label,
      min: ref.min ?? base.min,
      max: ref.max ?? base.max,
      step: ref.step ?? base.step,
      default: typeof ref.default === "number" ? ref.default : base.default,
    };
  }
  if (base.type === "select") {
    return { ...base, default: typeof ref.default === "string" ? ref.default : base.default };
  }
  return { ...base, default: typeof ref.default === "boolean" ? ref.default : base.default };
}

export function resolveControls(entry: RegistryEntry): ControlDef[] {
  return entry.controls.map(resolveControl);
}

/** Default values for a component's controls, keyed by control key. */
export function defaultSettings(entry: RegistryEntry): Settings {
  const settings: Settings = {};
  for (const control of resolveControls(entry)) settings[control.key] = control.default;
  return settings;
}
