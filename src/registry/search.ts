import type { RegistryEntry } from "./types";

export interface ComponentFilters {
  query?: string;
  category?: string;
  engine?: string;
  source?: string;
}

/** Text the search matches against: id, name, tags, description and metadata. */
function haystack(entry: RegistryEntry): string {
  return [
    entry.id,
    entry.name,
    entry.category,
    entry.description,
    entry.source,
    entry.engine,
    entry.complexity,
    ...entry.tags,
    ...entry.inspiration,
  ]
    .join(" ")
    .toLowerCase();
}

/** Every whitespace-separated term must appear somewhere in the entry. */
export function matchesQuery(entry: RegistryEntry, query: string): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const text = haystack(entry);
  return terms.every((term) => text.includes(term));
}

export function filterComponents(entries: RegistryEntry[], filters: ComponentFilters): RegistryEntry[] {
  return entries.filter((entry) => {
    if (filters.category && filters.category !== "all" && entry.category !== filters.category) return false;
    if (filters.engine && filters.engine !== "all" && entry.engine !== filters.engine) return false;
    if (filters.source && filters.source !== "all" && entry.source !== filters.source) return false;
    if (filters.query && !matchesQuery(entry, filters.query)) return false;
    return true;
  });
}

/** Scores entries so that exact id and name hits come first. Used by the command-line search. */
export function rankComponents(entries: RegistryEntry[], query: string): RegistryEntry[] {
  const q = query.trim().toLowerCase();
  const scored = filterComponents(entries, { query }).map((entry) => {
    let score = 0;
    if (entry.id === q) score += 100;
    if (entry.name.toLowerCase() === q) score += 80;
    if (entry.id.includes(q)) score += 20;
    if (entry.tags.some((tag) => tag === q)) score += 10;
    return { entry, score };
  });
  return scored.sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id)).map((item) => item.entry);
}
