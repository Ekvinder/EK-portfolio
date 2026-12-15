import type { SplitFlapTileState } from "@/hooks/useSplitFlap";

interface SplitFlapTileProps {
  tile: SplitFlapTileState;
}

export function SplitFlapTile({ tile }: SplitFlapTileProps) {
  const { displayChar, isLocked, tickCount } = tile;

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center overflow-hidden select-none w-[clamp(2.05rem,10.5vw,5.2rem)] h-[clamp(2.9rem,13.5vw,6.2rem)] md:w-auto md:flex-1 md:h-[clamp(5.2rem,12.5vw,16.5rem)] rounded-[var(--radius-sm)] border transition-colors duration-[var(--duration-normal)]"
      style={{
        background:
          "linear-gradient(180deg, var(--bg-tile-top) 0%, var(--bg-tile-bottom) 100%)",
        borderColor: isLocked ? "var(--border-medium)" : "var(--border-accent)",
        boxShadow: "var(--shadow-tile)",
      }}
    >
      {/* Top half subtle sheen */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, transparent 100%)",
        }}
      />

      {/* Character glyph */}
      <span
        key={tickCount}
        className="split-flap-char-tick relative z-10 font-mono font-[var(--font-weight-bold)] leading-none tracking-tight text-[clamp(1.85rem,9vw,4.6rem)] md:text-[clamp(3rem,7.3vw,11.2rem)]"
        style={{
          color: isLocked ? "var(--text-heading)" : "var(--accent-animation-highlight)",
        }}
      >
        {displayChar}
      </span>

      {/* Mechanical split-flap center hinge */}
      <span
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-px -translate-y-1/2"
        style={{
          backgroundColor: "var(--bg-main)",
          boxShadow: "0 1px 0 rgba(255, 255, 255, 0.05)",
        }}
      />
    </span>
  );
}
