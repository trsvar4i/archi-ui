export const CATEGORIES = [
  "buttons",
  "inputs",
  "accordion",
  "text",
  "cards",
  "loaders",
  "navigation",
  "backgrounds",
  "tabs",
  "dialogs",
  "tooltips",
  "toggles",
  "selects",
  "progress",
  "carousels",
  "badges",
  "breadcrumbs",
  "alerts",
  "chips",
  "timelines",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type Engine = "motion" | "css" | "svg" | "canvas";
export type Complexity = "light" | "medium" | "heavy";
export type Status = "planned" | "ready";
export type Implementation = "original" | "independent" | "adapted" | "external";

export interface PropDoc {
  name: string;
  type: string;
  default: string;
  description: string;
}

/** Reference to a playground control. Values here override the shared control definition. */
export interface ControlRef {
  key: string;
  label?: string;
  default?: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
}

export interface RegistryEntry {
  id: string;
  name: string;
  category: Category;
  description: string;
  source: string;
  sourceUrl: string;
  inspiration: string[];
  implementation: Implementation;
  license: string;
  engine: Engine;
  dependencies: string[];
  interactive: boolean;
  mobileFriendly: boolean;
  reducedMotion: boolean;
  touchFallback: string | null;
  desktopOnly: boolean;
  complexity: Complexity;
  status: Status;
  componentPath: string;
  installCommand: string | null;
  tags: string[];
  props: PropDoc[];
  controls: ControlRef[];
}

export const CATEGORY_TITLES: Record<Category, string> = {
  buttons: "Buttons",
  inputs: "Inputs",
  accordion: "FAQ / Accordion",
  text: "Text animations",
  cards: "Cards",
  loaders: "Loaders / Progress",
  navigation: "Navigation",
  backgrounds: "Backgrounds",
  tabs: "Tabs",
  dialogs: "Dialogs",
  tooltips: "Tooltips",
  toggles: "Toggles",
  selects: "Selects",
  progress: "Progress",
  carousels: "Carousels",
  badges: "Badges",
  breadcrumbs: "Breadcrumbs",
  alerts: "Alerts",
  chips: "Chips",
  timelines: "Timelines",
};
