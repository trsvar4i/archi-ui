import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { components } from "../src/registry/index";
import { CATEGORIES } from "../src/registry/types";
import { filterComponents, rankComponents } from "../src/registry/search";

const root = resolve(import.meta.dirname, "..");

describe("registry", () => {
  it("has unique ids", () => {
    const ids = components.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has at least five components in every starting category", () => {
    for (const category of CATEGORIES) {
      const count = components.filter((entry) => entry.category === category).length;
      expect(count, category).toBeGreaterThanOrEqual(5);
    }
  });

  it("points every entry at an existing component file", () => {
    for (const entry of components) {
      expect(existsSync(join(root, entry.componentPath)), entry.id).toBe(true);
    }
  });

  it("does not mark entries ready while their licence is unverified", () => {
    for (const entry of components.filter((item) => item.status === "ready")) {
      expect(entry.license, entry.id).not.toMatch(/to-be-verified/);
    }
  });

  it("gives every entry a source URL", () => {
    for (const entry of components) {
      expect(entry.sourceUrl, entry.id).toMatch(/^https:\/\//);
    }
  });
});

describe("search", () => {
  it("filters by category and engine", () => {
    const loaders = filterComponents(components, { category: "loaders" });
    expect(loaders.every((entry) => entry.category === "loaders")).toBe(true);
    const canvas = filterComponents(components, { engine: "canvas" });
    expect(canvas.map((entry) => entry.id)).toContain("interactive-dots");
  });

  it("requires every query term to match", () => {
    const hits = filterComponents(components, { query: "hover card" });
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((entry) => `${entry.name} ${entry.tags.join(" ")} ${entry.description}`.toLowerCase().includes("hover") || entry.tags.includes("hover"))).toBe(true);
  });

  it("ranks exact id matches first", () => {
    const ranked = rankComponents(components, "tilt-card");
    expect(ranked[0]?.id).toBe("tilt-card");
  });
});
