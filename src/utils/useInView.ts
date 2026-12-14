import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Tracks whether an element is inside the viewport.
 * Components use it to pause infinite animations off screen; the playground uses it to load demos lazily.
 */
export function useInView<T extends Element = HTMLElement>(initial = true): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(initial);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}
