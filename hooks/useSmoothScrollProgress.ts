"use client";

import { useEffect, useState, type RefObject } from "react";

interface UseSmoothScrollProgressOptions {
  /** Damping factor per animation frame (smaller = slower, smoother) */
  damping?: number;
}

/**
 * Tracks smoothed 0..1 scroll progress through a tall sticky container.
 */
export function useSmoothScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  { damping = 0.075 }: UseSmoothScrollProgressOptions = {},
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let target = 0;
    let current = 0;
    let rafId: number | null = null;

    const computeTarget = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      target = raw;
    };

    const tick = () => {
      const diff = target - current;
      if (prefersReducedMotion || Math.abs(diff) < 0.0005) {
        current = target;
        setProgress(current);
        rafId = null;
        return;
      }

      current += diff * damping;
      setProgress(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      computeTarget();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTarget();
    current = target;
    setProgress(current);

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("pageshow", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("pageshow", onScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [containerRef, damping]);

  return progress;
}
