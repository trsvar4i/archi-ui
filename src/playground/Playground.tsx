import { useEffect, useMemo, useState } from "react";
import { components } from "../registry";
import { CATEGORIES, type Category } from "../registry/types";
import { filterComponents } from "../registry/search";
import { defaultSettings } from "./controls";
import { ComponentCard, type DialogTab } from "./ComponentCard";
import { ComponentDialog } from "./ComponentDialog";
import { CategoryFilter } from "./CategoryFilter";
import { Search } from "./Search";
import type { Settings } from "../utils/settings";
import "./board.css";

type Theme = "light" | "dark";
const THEME_KEY = "archi-ui-theme";

function readInitialTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be unavailable (private mode); fall back to the system preference.
  }
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

const uniqueSorted = (values: string[]) => Array.from(new Set(values)).sort();

interface Selection {
  id: string;
  tab: DialogTab;
}

export function Playground() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [engine, setEngine] = useState<string>("all");
  const [source, setSource] = useState<string>("all");
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [replayAll, setReplayAll] = useState(0);
  const [cardReplays, setCardReplays] = useState<Record<string, number>>({});
  const [overrides, setOverrides] = useState<Record<string, Settings>>({});
  const [selection, setSelection] = useState<Selection | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Persisting the choice is optional.
    }
  }, [theme]);

  const visible = useMemo(
    () => filterComponents(components, { query, category, engine, source }),
    [query, category, engine, source],
  );

  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const entry of components) result[entry.category] = (result[entry.category] ?? 0) + 1;
    return result;
  }, []);

  const engines = useMemo(() => uniqueSorted(components.map((c) => c.engine)), []);
  const sources = useMemo(() => uniqueSorted(components.map((c) => c.source)), []);
  const selectedEntry = selection ? components.find((c) => c.id === selection.id) ?? null : null;

  const settingsFor = (id: string, entry: (typeof components)[number]): Settings => ({
    ...defaultSettings(entry),
    ...overrides[id],
  });

  const replayToken = (id: string) => `${replayAll}:${cardReplays[id] ?? 0}`;

  const replayCard = (id: string) => setCardReplays((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  const changeSetting = (id: string, key: string, value: number | string | boolean) => {
    setOverrides((prev) => ({ ...prev, [id]: { ...prev[id], [key]: value } }));
  };

  const resetSettings = (id: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const categoryCounts = counts as Record<Category, number>;

  return (
    <div className="bd-app">
      <header className="bd-header">
        <div className="bd-title-row">
          <div>
            <p className="bd-eyebrow">ARCHI UI</p>
            <h1 className="bd-title">Interactive Component Library</h1>
          </div>
          <div className="bd-stats" aria-label="Library totals">
            <span>
              <strong>{components.length}</strong> components
            </span>
            <span>
              <strong>{CATEGORIES.length}</strong> categories
            </span>
          </div>
        </div>

        <div className="bd-toolbar">
          <Search value={query} onChange={setQuery} resultCount={visible.length} />

          <label className="bd-select">
            <span>Engine</span>
            <select value={engine} onChange={(event) => setEngine(event.target.value)}>
              <option value="all">All engines</option>
              {engines.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <label className="bd-select">
            <span>Source</span>
            <select value={source} onChange={(event) => setSource(event.target.value)}>
              <option value="all">All sources</option>
              {sources.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <div className="bd-theme" role="group" aria-label="Theme">
            {(["light", "dark"] as Theme[]).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
              >
                {value === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>

          <button type="button" className="bd-btn bd-btn--primary" onClick={() => setReplayAll((n) => n + 1)}>
            Replay all
          </button>
        </div>
      </header>

      <div className="bd-layout">
        <CategoryFilter
          selected={category}
          counts={categoryCounts}
          total={components.length}
          onSelect={setCategory}
        />

        <main className="bd-main" id="main">
          {visible.length === 0 ? (
            <p className="bd-empty">Nothing matches these filters. Try a shorter search or reset the engine and source.</p>
          ) : (
            <div className="bd-grid">
              {visible.map((entry) => (
                <ComponentCard
                  key={entry.id}
                  entry={entry}
                  index={components.indexOf(entry)}
                  settings={settingsFor(entry.id, entry)}
                  replayToken={replayToken(entry.id)}
                  onReplay={() => replayCard(entry.id)}
                  onOpen={(tab) => setSelection({ id: entry.id, tab })}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {selectedEntry && selection && (
        <ComponentDialog
          key={selectedEntry.id}
          entry={selectedEntry}
          tab={selection.tab}
          settings={settingsFor(selectedEntry.id, selectedEntry)}
          replayToken={replayToken(selectedEntry.id)}
          onTabChange={(tab) => setSelection({ id: selection.id, tab })}
          onSettingChange={(key, value) => changeSetting(selectedEntry.id, key, value)}
          onSettingsReset={() => resetSettings(selectedEntry.id)}
          onReplay={() => replayCard(selectedEntry.id)}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  );
}
