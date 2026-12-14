"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";
import "./backgrounds.css";

export interface InteractiveDotsProps {
  className?: string;
  /** Dots per row. */
  density?: number;
  /** How strongly the pointer pushes dots away, 0 to 1. */
  intensity?: number;
  /** When false, the dots never react to the pointer. */
  pointer?: boolean;
}

interface Dot {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
}

const REPEL_RADIUS = 120;
const RETURN_EASE = 0.08;

/**
 * A grid of dots that are pushed away by the pointer and spring back.
 * Draws on a canvas: the frame loop runs only while the canvas is visible and not in reduced motion.
 */
export function InteractiveDots({ className, density = 18, intensity = 1, pointer = true }: InteractiveDotsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let pointerX = Number.NaN;
    let pointerY = Number.NaN;
    const dotColor = getComputedStyle(container).color || "#888";

    const build = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const spacing = width / Math.max(2, density);
      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({ x, y, baseX: x, baseY: y });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = dotColor;
      for (const dot of dots) {
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      const strength = intensity * 12;
      for (const dot of dots) {
        if (pointer && !Number.isNaN(pointerX)) {
          const dx = dot.x - pointerX;
          const dy = dot.y - pointerY;
          const distance = Math.hypot(dx, dy);
          if (distance < REPEL_RADIUS && distance > 0.001) {
            const force = (1 - distance / REPEL_RADIUS) * strength;
            dot.x += (dx / distance) * force;
            dot.y += (dy / distance) * force;
          }
        }
        dot.x += (dot.baseX - dot.x) * RETURN_EASE;
        dot.y += (dot.baseY - dot.y) * RETURN_EASE;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    build();
    if (reduce) {
      draw(); // Static dots only.
    } else {
      start();
    }

    // Pause the loop while the canvas is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      if (reduce) return;
      if (entry.isIntersecting) start();
      else stop();
    });
    observer.observe(container);

    const host = container.parentElement ?? container;
    const onMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
    };
    const onLeave = () => {
      pointerX = Number.NaN;
    };
    if (pointer && !reduce) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    const resizeObserver = new ResizeObserver(() => {
      build();
      if (reduce || !running) draw();
    });
    resizeObserver.observe(container);

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [density, intensity, pointer, reduce]);

  return (
    <div ref={containerRef} aria-hidden="true" className={cn("ai-bg", className)} style={{ pointerEvents: "none" }}>
      <canvas ref={canvasRef} className="ai-dots-canvas" />
    </div>
  );
}
