import data from "../../registry/components.json";
import type { RegistryEntry } from "./types";

/** All registry entries. The JSON file is the single source of truth for component metadata. */
export const components = data as RegistryEntry[];
