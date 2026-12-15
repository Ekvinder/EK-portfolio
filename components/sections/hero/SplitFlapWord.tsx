import { SplitFlapTile } from "@/components/sections/hero/SplitFlapTile";
import type { SplitFlapTileState } from "@/hooks/useSplitFlap";

interface SplitFlapWordProps {
  word: string;
  tiles: readonly SplitFlapTileState[];
}

export function SplitFlapWord({ word, tiles }: SplitFlapWordProps) {
  return (
    <span
      className="inline-flex items-center justify-center gap-1 sm:gap-1.5 lg:gap-2 rounded-[var(--radius-md)] border px-1 py-1.5 sm:px-2 sm:py-2 lg:px-2.5 lg:py-2.5 md:min-w-0"
      style={{
        flexGrow: tiles.length,
        flexBasis: 0,
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
        boxShadow: "var(--shadow-word-box)",
      }}
    >
      {tiles.map((tile, idx) => (
        <SplitFlapTile key={`${word}-${idx}`} tile={tile} />
      ))}
    </span>
  );
}
