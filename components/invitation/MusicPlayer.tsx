"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Music, Volume2, VolumeX, SlidersHorizontal } from "lucide-react";
import { weddingConfig } from "@/config/wedding";

interface MusicPlayerProps {
  isPlaying: boolean;
  volume: number;
  onToggle: () => void;
  onVolumeChange: (nextVolume: number) => void;
}

export function MusicPlayer({
  isPlaying,
  volume,
  onToggle,
  onVolumeChange,
}: MusicPlayerProps) {
  const [showControls, setShowControls] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
      aria-label="Wedding background music controls"
    >
      {showControls && (
        <div className="w-60 rounded-2xl border border-gold bg-ivory/95 p-3.5 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-serif text-xs font-semibold text-maroon">
                {weddingConfig.music.trackTitle}
              </p>
              <p className="truncate font-serif text-[11px] text-muted">
                {weddingConfig.music.subtitle}
              </p>
            </div>
            <Music className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <VolumeX className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <input
              type="range"
              aria-label="Music volume"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-maroon"
            />
            <Volume2 className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
          </div>
        </div>
      )}

      <div className="flex items-center gap-1.5 rounded-full border border-gold/85 bg-ivory/95 p-1.5 shadow-[0_10px_28px_-8px_rgba(78,15,17,0.3)] backdrop-blur-md">
        <button
          type="button"
          data-music-toggle="true"
          onClick={onToggle}
          aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
          className="flex items-center gap-2 rounded-full bg-maroon px-3.5 py-2 font-serif text-xs font-medium text-ivory transition-colors hover:bg-maroon-deep"
        >
          {isPlaying ? (
            <>
              <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                {[0, 1, 2].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={
                      prefersReducedMotion
                        ? { height: 8 }
                        : { height: ["4px", "12px", "5px"] }
                    }
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: bar * 0.2,
                      ease: "easeInOut",
                    }}
                    className="w-0.5 rounded-full bg-gold-bright"
                  />
                ))}
              </span>
              <span>Playing</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
              <span>Music</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowControls((prev) => !prev)}
          aria-expanded={showControls}
          aria-label="Toggle music volume controls"
          className="flex h-8 w-8 items-center justify-center rounded-full text-maroon transition-colors hover:bg-ivory-deep"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
