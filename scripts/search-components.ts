/**
 * Command-line search over the registry, for people and coding agents.
 *   npm run search -- tilt
 *   npm run search -- "hover card"
 *   npm run search -- --json loader
 */
import { components } from "../src/registry/index.ts";
import { rankComponents } from "../src/registry/search.ts";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const query = args.filter((arg) => arg !== "--json").join(" ").trim();

if (!query) {
  console.error('Usage: npm run search -- <query>   (try: npm run search -- "button hover")');
  process.exit(1);
}

const results = rankComponents(components, query);

if (asJson) {
  console.log(JSON.stringify(results, null, 2));
} else if (results.length === 0) {
  console.log(`No components match "${query}".`);
} else {
  for (const entry of results) {
    console.log(`${entry.id.padEnd(28)} ${entry.category.padEnd(12)} ${entry.engine.padEnd(7)} ${entry.status.padEnd(8)} ${entry.componentPath}`);
  }
  console.log(`\n${results.length} match(es).`);
}
