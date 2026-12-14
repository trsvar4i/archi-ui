import { useId } from "react";

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
}

/** Text search over name, id, tags, engine and source. */
export function Search({ value, onChange, resultCount }: SearchProps) {
  const id = useId();
  return (
    <div className="bd-search">
      <label htmlFor={id} className="ai-sr-only">
        Search components
      </label>
      <input
        id={id}
        type="search"
        placeholder="Search by name, id, tag or engine"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      <span className="bd-search-count" aria-live="polite">
        {resultCount} shown
      </span>
    </div>
  );
}
