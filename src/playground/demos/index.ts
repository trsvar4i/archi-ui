import type { Category } from "../../registry/types";
import type { DemoModule } from "./types";

/** One dynamic import per category, so a category's demo code loads only when its cards are visible. */
const loaders: Record<Category, () => Promise<DemoModule>> = {
  buttons: () => import("./buttons"),
  inputs: () => import("./inputs"),
  accordion: () => import("./accordion"),
  text: () => import("./text"),
  cards: () => import("./cards"),
  loaders: () => import("./loaders"),
  navigation: () => import("./navigation"),
  backgrounds: () => import("./backgrounds"),
};

const cache = new Map<Category, Promise<DemoModule>>();

/** Loads a category's demos once and reuses the same promise afterwards. */
export function loadDemos(category: Category): Promise<DemoModule> {
  let pending = cache.get(category);
  if (!pending) {
    pending = loaders[category]();
    cache.set(category, pending);
  }
  return pending;
}
