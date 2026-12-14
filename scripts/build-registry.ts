/**
 * Regenerates the component table in README.md from registry/components.json.
 * Run after adding or changing components: `npm run registry`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { components } from "../src/registry/index.ts";
import { CATEGORY_TITLES, CATEGORIES } from "../src/registry/types.ts";

const root = resolve(import.meta.dirname, "..");
const readmePath = join(root, "README.md");
const START = "<!-- registry:start -->";
const END = "<!-- registry:end -->";

const rows = CATEGORIES.flatMap((category) => {
  const entries = components.filter((entry) => entry.category === category);
  return entries.map(
    (entry) =>
      `| ${CATEGORY_TITLES[category]} | ${entry.name} | \`${entry.id}\` | ${entry.engine} | ${entry.complexity} | ${entry.status} |`,
  );
});

const table = [
  "| Category | Component | Id | Engine | Complexity | Status |",
  "| --- | --- | --- | --- | --- | --- |",
  ...rows,
].join("\n");

const readme = readFileSync(readmePath, "utf8");
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start === -1 || end === -1 || end < start) {
  throw new Error(`README.md must contain ${START} and ${END} markers.`);
}

const updated = `${readme.slice(0, start + START.length)}\n\n${table}\n\n${readme.slice(end)}`;
writeFileSync(readmePath, updated);
console.log(`README component table updated: ${components.length} rows.`);
