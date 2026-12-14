import { CATEGORY_TITLES, type RegistryEntry } from "../registry/types";
import type { Settings } from "../utils/settings";
import { LazyDemo } from "./LazyDemo";

export type DialogTab = "preview" | "code" | "props";

interface ComponentCardProps {
  entry: RegistryEntry;
  index: number;
  settings: Settings;
  replayToken: string;
  onReplay: () => void;
  onOpen: (tab: DialogTab) => void;
}

export function ComponentCard({ entry, index, settings, replayToken, onReplay, onOpen }: ComponentCardProps) {
  const titleId = `card-${entry.id}`;
  return (
    <article className="bd-card" aria-labelledby={titleId}>
      <header className="bd-card-head">
        <span className="bd-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="bd-chip">{CATEGORY_TITLES[entry.category]}</span>
        <span className={`bd-status bd-status--${entry.status}`}>{entry.status}</span>
      </header>

      <LazyDemo entry={entry} settings={settings} replayToken={replayToken} />

      <div className="bd-card-foot">
        <h2 id={titleId} className="bd-card-title">
          {entry.name}
        </h2>
        <p className="bd-card-desc">{entry.description}</p>
        <dl className="bd-meta">
          <div>
            <dt>Source</dt>
            <dd>{entry.source}</dd>
          </div>
          <div>
            <dt>Engine</dt>
            <dd>{entry.engine}</dd>
          </div>
          <div>
            <dt>Complexity</dt>
            <dd>{entry.complexity}</dd>
          </div>
        </dl>
        <div className="bd-actions">
          <button type="button" className="bd-btn" onClick={onReplay}>
            Replay
          </button>
          <button type="button" className="bd-btn" onClick={() => onOpen("code")}>
            Code
          </button>
          <a className="bd-btn bd-btn--link" href={entry.sourceUrl} target="_blank" rel="noopener noreferrer">
            Source
            <span className="ai-sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
