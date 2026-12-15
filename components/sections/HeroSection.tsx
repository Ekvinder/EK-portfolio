"use client";

import Image from "next/image";
import { useRef } from "react";
import { HeroOverviewLayer } from "@/components/sections/hero/HeroOverviewLayer";
import { SplitFlapWord } from "@/components/sections/hero/SplitFlapWord";
import { HERO_CONTENT } from "@/data/home.data";
import { useSmoothScrollProgress } from "@/hooks/useSmoothScrollProgress";
import { useSplitFlapBoard, type SplitFlapTileState } from "@/hooks/useSplitFlap";

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface CurtainFaceProps {
  wordSlices: readonly { word: string; tiles: readonly SplitFlapTileState[] }[];
}

function CurtainFace({ wordSlices }: CurtainFaceProps) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center px-1.5 py-[var(--space-section-y)] sm:px-3 lg:px-5"
      style={{ backgroundColor: "var(--bg-main)" }}
    >
      {/* Ambient architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 48%, var(--glow-beam), transparent 70%), radial-gradient(ellipse 45% 35% at 50% 60%, var(--glow-accent), transparent 75%)",
        }}
      />

      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex w-full flex-col items-center justify-center text-center">
        <div className="flex w-full flex-col items-center justify-center gap-3 md:flex-row md:flex-nowrap md:items-stretch md:gap-3 lg:gap-5">
          {wordSlices.map(({ word, tiles }) => (
            <SplitFlapWord key={word} word={word} tiles={tiles} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  // Smooth, slow damped scroll progress
  const progress = useSmoothScrollProgress(containerRef, { damping: 0.04 });
  const allTiles = useSplitFlapBoard(HERO_CONTENT.nameWords, HERO_CONTENT.splitFlap);

  const wordSlices = HERO_CONTENT.nameWords.map((word, index) => {
    const start = HERO_CONTENT.nameWords
      .slice(0, index)
      .reduce((sum, prev) => sum + prev.length, 0);
    return {
      word,
      tiles: allTiles.slice(start, start + word.length),
    };
  });

  // Bike rides slowly left-to-right across the center line (-18vw -> 114vw)
  const bikeXvw = -18 + progress * 132;
  // Cut vertex tracks the bike across the viewport (0% -> 100%)
  const cutPct = Math.min(100, Math.max(0, smoothstep(0.04, 0.74, progress) * 100));

  // Cut halves hinge open upward & downward around the bike's cut point
  const flapAngleDeg = smoothstep(0.04, 0.42, progress) * 26;
  // Once the bike finishes slicing across, both cut halves glide completely offscreen
  const exitLiftVh = smoothstep(0.66, 0.98, progress) * 62;

  const bikeOpacity = Math.min(1, progress * 10) * Math.min(1, (1 - progress) * 10);
  const curtainFullyCleared = exitLiftVh >= 61.5;
  const curtainInteractive = exitLiftVh < 45;

  return (
    <section
      ref={containerRef}
      aria-label="Introduction"
      className="relative h-[440vh] w-full"
      style={{ backgroundColor: "var(--bg-main)" }}
    >
      <h1 className="sr-only">{HERO_CONTENT.fullName}</h1>

      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        {/* Layer 1: Revealed Overview Section underneath */}
        <div className="absolute inset-0 z-10">
          <HeroOverviewLayer
            overview={HERO_CONTENT.overview}
            revealProgress={smoothstep(0.15, 0.95, progress)}
          />
        </div>

        {/* Layer 2: Split-Flap Name Curtain with hinged top/bottom cut halves */}
        {progress <= 0.002 ? (
          <div aria-hidden="true" className="absolute inset-0 z-20">
            <CurtainFace wordSlices={wordSlices} />
          </div>
        ) : !curtainFullyCleared ? (
          <div
            aria-hidden="true"
            className={`absolute inset-0 z-20 ${
              curtainInteractive ? "" : "pointer-events-none"
            }`}
          >
            {/* Uncut portion ahead of the bike (still connected) */}
            {cutPct < 99.9 && (
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 0 0 ${cutPct}%)`,
                }}
              >
                <CurtainFace wordSlices={wordSlices} />
              </div>
            )}

            {/* Cut top half behind the bike: visibly swings & lifts UPWARD */}
            {cutPct > 0.1 && (
              <div
                className="absolute inset-0 will-change-transform"
                style={{
                  clipPath: `inset(0 ${100 - cutPct}% 50% 0)`,
                  transformOrigin: `${cutPct}% 50%`,
                  transform: `translate3d(0, ${-exitLiftVh}vh, 0) rotate(${flapAngleDeg}deg)`,
                }}
              >
                <CurtainFace wordSlices={wordSlices} />
              </div>
            )}

            {/* Cut bottom half behind the bike: visibly swings & drops DOWNWARD */}
            {cutPct > 0.1 && (
              <div
                className="absolute inset-0 will-change-transform"
                style={{
                  clipPath: `inset(50% ${100 - cutPct}% 0 0)`,
                  transformOrigin: `${cutPct}% 50%`,
                  transform: `translate3d(0, ${exitLiftVh}vh, 0) rotate(${-flapAngleDeg}deg)`,
                }}
              >
                <CurtainFace wordSlices={wordSlices} />
              </div>
            )}
          </div>
        ) : null}

        {/* Layer 3: Transparent motorcycle at the cut vertex */}
        {progress > 0.003 && progress < 0.995 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 z-30 w-[clamp(9rem,19vw,17.5rem)] will-change-transform"
            style={{
              transform: `translate3d(${bikeXvw}vw, -50%, 0)`,
              opacity: bikeOpacity,
            }}
          >
            <Image
              src={HERO_CONTENT.bikeImageSrc}
              alt={HERO_CONTENT.bikeImageAlt}
              width={755}
              height={392}
              priority
              className="h-auto w-full select-none object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
}
