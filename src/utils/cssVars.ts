import type { CSSProperties } from "react";

/** Builds a style object from CSS custom properties, dropping undefined values. */
export function cssVars(vars: Record<string, string | number | undefined>): CSSProperties {
  const out: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(vars)) {
    if (value !== undefined) out[key] = value;
  }
  return out as CSSProperties;
}

/** Makes a string safe to use inside url(#id) and as an SVG id. */
export function safeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}
