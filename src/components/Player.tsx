
import { usePreview } from "../hooks/usePreview";
import type { Piece } from "../types";

export function Player({ piece }: { piece: Piece }) {
  const { playing, progress, error, toggle, seek } = usePreview(piece.audio);

  return (
    <div className="mt-12 flex items-center gap-6 md:gap-10">
      <button
        onClick={toggle}
        disabled={!piece.audio}
        aria-label={playing ? "Pause preview" : "Play preview"}
        className="play-button group flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-current/40 transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30 md:h-24 md:w-24"
      >
        {playing ? (
          <span className="flex gap-1.5">
            <i className="h-5 w-px bg-current" />
            <i className="h-5 w-px bg-current" />
          </span>
        ) : (
          <span className="ml-1 block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="mb-3 flex justify-between text-[9px] uppercase tracking-[0.2em] opacity-60">
          <span>
            {error
              ? "Preview unavailable"
              : playing
                ? "Preview playing"
                : "Listen to preview"}
          </span>
          <span>{piece.duration}</span>
        </div>

        <div className="relative flex h-4 items-center">
          <div className="h-px w-full bg-current/25">
            <div
              className="h-px bg-current transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={(e) => seek(Number(e.target.value))}
            disabled={!piece.audio}
            aria-label="Seek audio preview"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          />
        </div>

        {error && (
          <p className="mt-2 text-[10px] opacity-50" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
