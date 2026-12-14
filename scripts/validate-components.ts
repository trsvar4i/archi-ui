/**
 * Checks registry integrity before a build:
 * - ids are unique and every required field is present;
 * - each component file exists and each entry has a demo registered in its category module;
 * - each category has at least five components (the first-release acceptance rule);
 * - ready components have a readable license and a real source URL.
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { components } from "../src/registry/index.ts";
import { CATEGORIES, type RegistryEntry } from "../src/registry/types.ts";

const root = resolve(import.meta.dirname, "..");
const errors: string[] = [];
const warnings: string[] = [];

const REQUIRED: (keyof RegistryEntry)[] = [
  "id",
  "name",
  "category",
  "description",
  "source",
  "sourceUrl",
  "implementation",
  "license",
  "engine",
  "componentPath",
  "status",
  "tags",
  "props",
  "controls",
];
const STATUSES = new Set(["planned", "ready"]);
const IMPLEMENTATIONS = new Set(["original", "independent", "adapted", "external"]);

const seen = new Set<string>();
for (const entry of components) {
  const label = entry.id || "(no id)";

  for (const field of REQUIRED) {
    const value = entry[field];
    if (value === undefined || value === null || value === "") errors.push(`${label}: missing "${field}"`);
  }

  if (seen.has(entry.id)) errors.push(`${label}: duplicate id`);
  seen.add(entry.id);

  if (!STATUSES.has(entry.status)) errors.push(`${label}: unknown status "${entry.status}"`);
  if (!IMPLEMENTATIONS.has(entry.implementation)) errors.push(`${label}: unknown implementation "${entry.implementation}"`);
  if (!(CATEGORIES as readonly string[]).includes(entry.category)) errors.push(`${label}: unknown category "${entry.category}"`);

  if (!existsSync(join(root, entry.componentPath))) {
    errors.push(`${label}: component file not found at ${entry.componentPath}`);
  }

  const demoFile = join(root, "src/playground/demos", `${entry.category}.tsx`);
  if (!existsSync(demoFile)) {
    errors.push(`${label}: demo module missing for category "${entry.category}"`);
  } else if (!readFileSync(demoFile, "utf8").includes(`"${entry.id}":`)) {
    errors.push(`${label}: no demo registered in src/playground/demos/${entry.category}.tsx`);
  }

  if (entry.status === "ready") {
    if (entry.sourceUrl.includes("REPO/")) warnings.push(`${label}: sourceUrl still has the REPO placeholder (set the repository owner before publishing)`);
    if (/to-be-verified|unclear/i.test(entry.license)) errors.push(`${label}: license is not verified`);
  }

  if (entry.implementation === "external" && !entry.installCommand) {
    errors.push(`${label}: external components need an installCommand`);
  }

  if (entry.interactive && !entry.touchFallback) {
    warnings.push(`${label}: interactive component without a touchFallback note`);
  }
}

for (const category of CATEGORIES) {
  const count = components.filter((entry) => entry.category === category).length;
  if (count < 5) errors.push(`category "${category}" has ${count} components; at least 5 are required`);
}

const total = components.length;
const ready = components.filter((entry) => entry.status === "ready").length;
console.log(`Registry: ${total} components, ${ready} ready, ${CATEGORIES.length} categories.`);
for (const warning of warnings) console.warn(`warning: ${warning}`);

if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}
console.log("Validation passed.");
