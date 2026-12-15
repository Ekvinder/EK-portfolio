"use client";

import { useEffect, useState } from "react";
import type { SplitFlapConfig } from "@/types/home.types";

const FLAP_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-/*:";

export interface SplitFlapTileState {
  displayChar: string;
  isLocked: boolean;
  tickCount: number;
}

function getInitialGlyph(targetChar: string, globalIndex: number): string {
  const upperTarget = targetChar.toUpperCase();
  if (upperTarget === " ") return " ";
  const candidate = FLAP_GLYPHS[(globalIndex * 5 + 3) % FLAP_GLYPHS.length];
  if (candidate === upperTarget) {
    return FLAP_GLYPHS[(globalIndex * 5 + 10) % FLAP_GLYPHS.length];
  }
  return candidate;
}

function pickRandomGlyph(excludeChar: string): string {
  const upperExclude = excludeChar.toUpperCase();
  let candidate = FLAP_GLYPHS[Math.floor(Math.random() * FLAP_GLYPHS.length)];
  if (candidate === upperExclude) {
    candidate = FLAP_GLYPHS[(FLAP_GLYPHS.indexOf(candidate) + 7) % FLAP_GLYPHS.length];
  }
  return candidate;
}

/**
 * Drives a synchronized staggered split-flap reveal for all characters in a word list.
 * Runs automatically on mount and on bfcache pageshow restore.
 */
export function useSplitFlapBoard(
  words: readonly string[],
  config: SplitFlapConfig,
): SplitFlapTileState[] {
  const flatTargets = words.flatMap((w) => Array.from(w.toUpperCase()));
  const joinedKey = flatTargets.join("");

  const [tiles, setTiles] = useState<SplitFlapTileState[]>(() =>
    flatTargets.map((char, idx) => ({
      displayChar: getInitialGlyph(char, idx),
      isLocked: char === " ",
      tickCount: 0,
    })),
  );

  useEffect(() => {
    const targets = Array.from(joinedKey);
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let timeouts: number[] = [];
    let intervals: number[] = [];

    const clearAllTimers = () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      timeouts = [];
      intervals = [];
    };

    const runReveal = () => {
      clearAllTimers();

      if (prefersReducedMotion) {
        const reducedId = window.setTimeout(() => {
          setTiles(
            targets.map((char) => ({
              displayChar: char,
              isLocked: true,
              tickCount: 0,
            })),
          );
        }, 0);
        timeouts.push(reducedId);
        return;
      }

      targets.forEach((targetChar, globalIndex) => {
        if (targetChar === " ") return;

        const totalRolls = config.minRolls + globalIndex * config.rollsPerIndex;
        const startDelay = config.initialDelayMs + globalIndex * config.staggerMs;
        let step = 0;

        const timeoutId = window.setTimeout(() => {
          setTiles((prev) => {
            const next = [...prev];
            next[globalIndex] = {
              displayChar: pickRandomGlyph(targetChar),
              isLocked: false,
              tickCount: (prev[globalIndex]?.tickCount ?? 0) + 1,
            };
            return next;
          });

          const intervalId = window.setInterval(() => {
            step += 1;
            const locked = step >= totalRolls;
            if (locked) {
              window.clearInterval(intervalId);
            }
            setTiles((prev) => {
              const next = [...prev];
              next[globalIndex] = {
                displayChar: locked ? targetChar : pickRandomGlyph(targetChar),
                isLocked: locked,
                tickCount: (prev[globalIndex]?.tickCount ?? 0) + 1,
              };
              return next;
            });
          }, config.tickMs);

          intervals.push(intervalId);
        }, startDelay);

        timeouts.push(timeoutId);
      });
    };

    runReveal();

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        runReveal();
      }
    };

    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
      clearAllTimers();
    };
  }, [
    joinedKey,
    config.initialDelayMs,
    config.minRolls,
    config.rollsPerIndex,
    config.staggerMs,
    config.tickMs,
  ]);

  return tiles;
}
