import type { ReactNode } from "react";
import type { Settings } from "../../utils/settings";

/** A demo renders one registry component with the playground settings applied. */
export type DemoFn = (settings: Settings) => ReactNode;

export interface DemoModule {
  demos: Record<string, DemoFn>;
}
