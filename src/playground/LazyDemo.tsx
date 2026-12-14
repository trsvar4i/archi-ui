import { Component, useEffect, useState, type ReactNode } from "react";
import type { RegistryEntry } from "../registry/types";
import { useInView } from "../utils/useInView";
import type { Settings } from "../utils/settings";
import { loadDemos } from "./demos";
import type { DemoFn } from "./demos/types";

interface BoundaryProps {
  children: ReactNode;
}

interface BoundaryState {
  failed: boolean;
}

/** Keeps one broken demo from taking down the rest of the board. */
class DemoBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <p className="bd-stage-error">This demo failed to render. Check the console.</p>;
    }
    return this.props.children;
  }
}

interface LazyDemoProps {
  entry: RegistryEntry;
  settings: Settings;
  /** Changing this value remounts the demo, which is how Replay works. */
  replayToken: string;
  /** Larger stage for the dialog preview. */
  large?: boolean;
}

/**
 * Renders a live demo only once its card is near the viewport. The category's demo module is
 * fetched on first use, and each demo runs inside its own error boundary.
 */
export function LazyDemo({ entry, settings, replayToken, large = false }: LazyDemoProps) {
  const [ref, inView] = useInView<HTMLDivElement>(false);
  const [demo, setDemo] = useState<DemoFn | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!inView || demo) return;
    let alive = true;
    loadDemos(entry.category)
      .then((module) => {
        if (!alive) return;
        const fn = module.demos[entry.id];
        if (fn) setDemo(() => fn);
        else setLoadError(true);
      })
      .catch(() => {
        if (alive) setLoadError(true);
      });
    return () => {
      alive = false;
    };
  }, [inView, demo, entry.category, entry.id]);

  return (
    <div ref={ref} className={large ? "bd-stage bd-stage--large" : "bd-stage"}>
      {loadError && <p className="bd-stage-error">No demo is registered for {entry.id}.</p>}
      {!loadError && (
        <DemoBoundary key={replayToken}>
          <div key={replayToken} className="bd-stage-inner">
            {demo ? demo(settings) : <span className="bd-stage-loading" aria-hidden="true" />}
          </div>
        </DemoBoundary>
      )}
    </div>
  );
}
