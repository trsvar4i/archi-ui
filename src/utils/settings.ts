/** Values controlled from the playground settings panel. */
export type Settings = Record<string, number | string | boolean>;

export function num(s: Settings, key: string, fallback: number): number {
  const value = s[key];
  return typeof value === "number" ? value : fallback;
}

export function str(s: Settings, key: string, fallback: string): string {
  const value = s[key];
  return typeof value === "string" ? value : fallback;
}

export function bool(s: Settings, key: string, fallback: boolean): boolean {
  const value = s[key];
  return typeof value === "boolean" ? value : fallback;
}
