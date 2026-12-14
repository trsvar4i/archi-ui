import { useEffect, useId, useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import { CATEGORY_TITLES, type RegistryEntry } from "../registry/types";
import { resolveControls, type ControlDef } from "./controls";
import { LazyDemo } from "./LazyDemo";
import { loadCategoryStyles, loadComponentSource } from "./source";
import type { DialogTab } from "./ComponentCard";
import type { Settings } from "../utils/settings";

const TABS: { id: DialogTab; label: string }[] = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code" },
  { id: "props", label: "Props" },
];

interface ComponentDialogProps {
  entry: RegistryEntry;
  tab: DialogTab;
  settings: Settings;
  replayToken: string;
  onTabChange: (tab: DialogTab) => void;
  onSettingChange: (key: string, value: number | string | boolean) => void;
  onSettingsReset: () => void;
  onReplay: () => void;
  onClose: () => void;
}

/** Full-size preview with settings, source code and props. Uses the native dialog for focus handling and Escape. */
export function ComponentDialog(props: ComponentDialogProps) {
  const { entry, tab, settings, replayToken, onTabChange, onSettingChange, onSettingsReset, onReplay, onClose } = props;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Open once on mount. No cleanup: closing here would fire the close event and unmount the dialog
  // (this happens under StrictMode's double effect run). Unmounting removes the element anyway.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    // A click on the dialog element itself (not its content) is a click on the backdrop.
    if (event.target === dialogRef.current) dialogRef.current?.close();
  };

  return (
    <dialog ref={dialogRef} className="bd-dialog" aria-labelledby={titleId} onClose={onClose} onClick={handleBackdropClick}>
      <div className="bd-dialog-head">
        <div>
          <p className="bd-dialog-kicker">{CATEGORY_TITLES[entry.category]}</p>
          <h2 id={titleId} className="bd-dialog-title">
            {entry.name}
          </h2>
        </div>
        <button type="button" className="bd-btn" onClick={() => dialogRef.current?.close()}>
          Close
        </button>
      </div>

      <div className="bd-tabs" role="tablist" aria-label="Component details">
        {TABS.map((item) => (
          <button
            key={item.id}
            id={`${titleId}-tab-${item.id}`}
            type="button"
            role="tab"
            className="bd-tab"
            aria-selected={tab === item.id}
            aria-controls={`${titleId}-panel`}
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => onTabChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div id={`${titleId}-panel`} role="tabpanel" aria-labelledby={`${titleId}-tab-${tab}`} className="bd-tabpanel">
        {tab === "preview" && (
          <div className="bd-preview">
            <LazyDemo entry={entry} settings={settings} replayToken={replayToken} large />
            <SettingsPanel
              entry={entry}
              settings={settings}
              onChange={onSettingChange}
              onReset={onSettingsReset}
              onReplay={onReplay}
            />
          </div>
        )}
        {tab === "code" && <CodePanel entry={entry} />}
        {tab === "props" && <PropsPanel entry={entry} />}
      </div>
    </dialog>
  );
}

interface SettingsPanelProps {
  entry: RegistryEntry;
  settings: Settings;
  onChange: (key: string, value: number | string | boolean) => void;
  onReset: () => void;
  onReplay: () => void;
}

function SettingsPanel({ entry, settings, onChange, onReset, onReplay }: SettingsPanelProps) {
  const controls = resolveControls(entry);
  if (controls.length === 0) return null;
  return (
    <form className="bd-settings" onSubmit={(event) => event.preventDefault()} aria-label="Preview settings">
      <div className="bd-settings-head">
        <h3>Settings</h3>
        <div className="bd-actions">
          <button type="button" className="bd-btn" onClick={onReplay}>
            Replay
          </button>
          <button type="button" className="bd-btn" onClick={onReset}>
            Reset
          </button>
        </div>
      </div>
      {controls.map((control) => (
        <ControlField key={control.key} control={control} value={settings[control.key]} onChange={onChange} />
      ))}
    </form>
  );
}

interface ControlFieldProps {
  control: ControlDef;
  value: number | string | boolean | undefined;
  onChange: (key: string, value: number | string | boolean) => void;
}

function ControlField({ control, value, onChange }: ControlFieldProps) {
  const id = useId();
  if (control.type === "toggle") {
    return (
      <div className="bd-field bd-field--row">
        <label htmlFor={id}>{control.label}</label>
        <input
          id={id}
          type="checkbox"
          checked={value === true}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(control.key, event.target.checked)}
        />
      </div>
    );
  }
  if (control.type === "select") {
    return (
      <div className="bd-field">
        <label htmlFor={id}>{control.label}</label>
        <select id={id} value={String(value)} onChange={(event) => onChange(control.key, event.target.value)}>
          {control.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    );
  }
  const numeric = typeof value === "number" ? value : control.default;
  return (
    <div className="bd-field">
      <label htmlFor={id}>
        {control.label}
        <output htmlFor={id} className="bd-value">
          {numeric}
          {control.unit ? ` ${control.unit}` : ""}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={control.min}
        max={control.max}
        step={control.step}
        value={numeric}
        onChange={(event) => onChange(control.key, Number(event.target.value))}
      />
    </div>
  );
}

function CodePanel({ entry }: { entry: RegistryEntry }) {
  const [code, setCode] = useState<string | null>(null);
  const [styles, setStyles] = useState<{ path: string; css: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (entry.implementation === "external") return;
    let alive = true;
    setError(null);
    Promise.all([loadComponentSource(entry.componentPath), loadCategoryStyles(entry.componentPath)])
      .then(([source, css]) => {
        if (!alive) return;
        setCode(source);
        setStyles(css);
      })
      .catch((reason: unknown) => {
        if (alive) setError(reason instanceof Error ? reason.message : "Could not load the source.");
      });
    return () => {
      alive = false;
    };
  }, [entry]);

  // External components ship an install command instead of copied source.
  if (entry.implementation === "external") {
    return (
      <div className="bd-code">
        <p>This component is not bundled here. Install it into your project with:</p>
        <pre className="bd-pre">
          <code>{entry.installCommand ?? "See the source link on the card."}</code>
        </pre>
      </div>
    );
  }

  const copy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setError("Copy failed. Select the code and copy it manually.");
    }
  };

  return (
    <div className="bd-code">
      <div className="bd-code-head">
        <p className="bd-path">{entry.componentPath}</p>
        <button type="button" className="bd-btn" onClick={copy} disabled={!code}>
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>
      {error && <p className="bd-stage-error">{error}</p>}
      {!error && !code && <p>Loading source…</p>}
      {code && (
        <pre className="bd-pre">
          <code>{code}</code>
        </pre>
      )}
      {styles && (
        <>
          <p className="bd-path">{styles.path}</p>
          <pre className="bd-pre">
            <code>{styles.css}</code>
          </pre>
        </>
      )}
    </div>
  );
}

function PropsPanel({ entry }: { entry: RegistryEntry }) {
  if (entry.props.length === 0) return <p>No props documented.</p>;
  return (
    <div className="bd-table-wrap">
      <table className="bd-table">
        <caption className="ai-sr-only">Props of {entry.name}</caption>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {entry.props.map((prop) => (
            <tr key={prop.name}>
              <td>
                <code>{prop.name}</code>
              </td>
              <td>
                <code>{prop.type}</code>
              </td>
              <td>
                <code>{prop.default}</code>
              </td>
              <td>{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
