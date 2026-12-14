"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "../../utils/cn";
import { cssVars } from "../../utils/cssVars";
import "./navigation.css";

export interface DockItem {
  label: string;
  icon: ReactNode;
  onSelect?: () => void;
}

export interface FloatingDockProps {
  items?: DockItem[];
  className?: string;
  /** Maximum magnification of the item under the pointer, e.g. 1.6 means 60% larger. */
  scale?: number;
  /** Corner radius of the dock in px. */
  radius?: number;
  /** Turns magnification off, for reduced motion. */
  reduceMotion?: boolean;
}

const ICON_STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const DEFAULT_DOCK_ITEMS: DockItem[] = [
  {
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...ICON_STROKE}>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10" />
      </svg>
    ),
  },
  {
    label: "Search",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...ICON_STROKE}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m20 20-4.2-4.2" />
      </svg>
    ),
  },
  {
    label: "Mail",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...ICON_STROKE}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    label: "Profile",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...ICON_STROKE}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
      </svg>
    ),
  },
  {
    label: "Settings",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...ICON_STROKE}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      </svg>
    ),
  },
];

interface DockButtonProps {
  item: DockItem;
  pointerX: MotionValue<number>;
  maxScale: number;
  reduceMotion: boolean;
}

function DockButton({ item, pointerX, maxScale, reduceMotion }: DockButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  // Distance from the pointer to this item's centre, recomputed whenever the pointer moves.
  const distance = useTransform(pointerX, (x) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || !Number.isFinite(x)) return Number.POSITIVE_INFINITY;
    return Math.abs(x - (rect.left + rect.width / 2));
  });
  const target = useTransform(distance, [0, 90, 200], reduceMotion ? [1, 1, 1] : [maxScale, 1.15, 1]);
  const scale = useSpring(target, { stiffness: 320, damping: 22 });

  return (
    <motion.div className="ai-dock-item" style={{ scale, transformOrigin: "50% 100%" }}>
      <span className="ai-dock-tip" aria-hidden="true">
        {item.label}
      </span>
      <button ref={ref} type="button" className="ai-dock-btn" aria-label={item.label} onClick={item.onSelect}>
        {item.icon}
      </button>
    </motion.div>
  );
}

/** A macOS-style dock: items grow as the pointer approaches. Touch and keyboard users get the unmagnified size. */
export function FloatingDock({ items = DEFAULT_DOCK_ITEMS, className, scale = 1.6, radius = 22, reduceMotion = false }: FloatingDockProps) {
  const systemReduce = useReducedMotion();
  const pointerX = useMotionValue(Number.POSITIVE_INFINITY);
  const magnify = !(reduceMotion || systemReduce);

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    pointerX.set(event.clientX);
  };

  return (
    <nav
      aria-label="Quick actions"
      className={cn("ai-dock", className)}
      style={cssVars({ "--ai-radius": `${radius}px` })}
      onPointerMove={handleMove}
      onPointerLeave={() => pointerX.set(Number.POSITIVE_INFINITY)}
    >
      {items.map((item) => (
        <DockButton key={item.label} item={item} pointerX={pointerX} maxScale={scale} reduceMotion={!magnify} />
      ))}
    </nav>
  );
}
