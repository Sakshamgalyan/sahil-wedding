"use client";

import React from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import {
  CornerOrnament,
  GaneshaEmblem,
  WaxSealMonogram,
} from "@/components/common/Motifs";

interface InvitationEnvelopeProps {
  envelopeRef: React.RefObject<HTMLDivElement | null>;
  flapRef: React.RefObject<HTMLDivElement | null>;
  sealRef: React.RefObject<HTMLButtonElement | null>;
  cardRef: React.RefObject<HTMLDivElement | null>;
  onOpen: () => void;
  isOpening: boolean;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function InvitationEnvelope({
  envelopeRef,
  flapRef,
  sealRef,
  cardRef,
  onOpen,
  isOpening,
  isMusicPlaying,
  onToggleMusic,
}: InvitationEnvelopeProps) {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between px-4 py-6 sm:px-6 sm:py-10">
      {/* Top Bar: Divine Invocation + Music Toggle */}
      <div className="z-20 flex w-full max-w-2xl items-center justify-between gap-4">
        <p className="font-devanagari text-xs font-semibold tracking-wide text-gold-bright sm:text-sm">
          {weddingConfig.invocations.ganeshMantra}
        </p>

        <button
          type="button"
          data-music-toggle="true"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? "Mute background music" : "Play background music"}
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/80 px-3.5 py-1.5 font-serif text-xs text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:bg-maroon-deep"
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
              <span>Music On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-gold-bright/80" aria-hidden="true" />
              <span>Play Music</span>
            </>
          )}
        </button>
      </div>

      {/* Center Interactive 3D Envelope */}
      <div className="relative my-auto flex w-full max-w-[440px] flex-col items-center py-4 sm:max-w-[500px]">
        {/* Warm candlelight radial aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,_rgba(223,192,124,0.2)_0%,_transparent_68%)]"
        />

        <p className="relative mb-5 text-center font-caps text-[11px] tracking-[0.32em] text-gold-bright uppercase sm:text-xs">
          You Are Cordially Invited
        </p>

        <div
          ref={envelopeRef}
          className="perspective-1600 relative w-full"
        >
          {/* Envelope outer silhouette */}
          <div className="relative mx-auto aspect-[4/3] w-full rounded-[22px] border border-gold/65 bg-[#5E1316] shadow-[0_32px_70px_-15px_rgba(24,4,5,0.75)]">
            {/* Ornamental gold perimeter inside envelope */}
            <div className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-gold/40" />

            {/* Subtle floral corners on the envelope */}
            <CornerOrnament className="pointer-events-none absolute top-3 left-3 h-7 w-7 opacity-60 sm:h-9 sm:w-9" />
            <CornerOrnament className="pointer-events-none absolute top-3 right-3 h-7 w-7 rotate-90 opacity-60 sm:h-9 sm:w-9" />
            <CornerOrnament className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 -rotate-90 opacity-60 sm:h-9 sm:w-9" />
            <CornerOrnament className="pointer-events-none absolute right-3 bottom-3 h-7 w-7 rotate-180 opacity-60 sm:h-9 sm:w-9" />

            {/* Sliding Inner Invitation Card */}
            <div
              ref={cardRef}
              className="absolute inset-x-4 top-4 bottom-4 z-10 flex flex-col items-center justify-center rounded-[14px] border-2 border-maroon bg-ivory px-4 py-4 text-center shadow-lg sm:inset-x-6 sm:top-5 sm:bottom-5"
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[10px] border border-gold/80 px-3 py-3">
                <GaneshaEmblem className="mb-1 h-16 w-14 opacity-90 sm:h-20 sm:w-16" />
                <p className="font-caps text-[9px] tracking-[0.26em] text-gold-deep uppercase sm:text-[10px]">
                  {weddingConfig.mainCelebration.title}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold italic text-maroon sm:text-3xl">
                  {weddingConfig.couple.groom.name}
                </h2>
                <span className="my-0.5 font-display text-xs italic text-gold-deep sm:text-sm">
                  — {weddingConfig.couple.connector} —
                </span>
                <h2 className="font-display text-2xl font-semibold italic text-maroon sm:text-3xl">
                  {weddingConfig.couple.bride.name}
                </h2>
                <p className="mt-2 font-serif text-[11px] text-ink/85 sm:text-xs">
                  {weddingConfig.mainCelebration.dateDisplay}
                </p>
              </div>
            </div>

            {/* Envelope Pocket Front Triangles */}
            <div
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[22px]"
              aria-hidden="true"
            >
              {/* Left pocket fold */}
              <div
                className="absolute inset-0 bg-[#6B171A]"
                style={{
                  clipPath: "polygon(0 0, 52% 54%, 0 100%)",
                  boxShadow: "inset 0 0 24px rgba(0,0,0,0.22)",
                }}
              />
              {/* Right pocket fold */}
              <div
                className="absolute inset-0 bg-[#651518]"
                style={{
                  clipPath: "polygon(100% 0, 48% 54%, 100% 100%)",
                }}
              />
              {/* Bottom pocket fold */}
              <div
                className="absolute inset-0 border-t border-gold/40 bg-[#72191C]"
                style={{
                  clipPath: "polygon(0 100%, 50% 48%, 100% 100%)",
                }}
              />
              {/* Subtle gold V seam */}
              <svg
                viewBox="0 0 400 300"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M0 300 L200 144 L400 300"
                  stroke="#C29B4E"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>

            {/* Top 3D Animated Flap */}
            <div
              ref={flapRef}
              className="preserve-3d pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%] origin-top"
              aria-hidden="true"
            >
              <div
                className="backface-hidden absolute inset-0 rounded-t-[22px] bg-gradient-to-b from-[#7E1D21] to-[#651417]"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  filter: "drop-shadow(0 8px 14px rgba(20, 3, 4, 0.45))",
                }}
              >
                <svg
                  viewBox="0 0 400 170"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <path
                    d="M6 2 L200 164 L394 2"
                    stroke="#D9B66B"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

            {/* Interactive Wax Seal in the Center */}
            <button
              ref={sealRef}
              type="button"
              onClick={onOpen}
              disabled={isOpening}
              aria-label="Break wax seal and open wedding invitation"
              className="group absolute top-[50%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-gold-bright disabled:cursor-default"
            >
              <WaxSealMonogram
                initials={weddingConfig.monogram.initials}
                className="h-20 w-20 drop-shadow-[0_10px_20px_rgba(15,3,4,0.55)] sm:h-24 sm:w-24"
              />
            </button>
          </div>
        </div>

        {/* Invitation CTA Button */}
        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={onOpen}
            disabled={isOpening}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-bright/80 bg-ivory px-7 py-3 font-serif text-sm font-semibold tracking-wider text-maroon shadow-[0_12px_28px_-6px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-gold-bright hover:text-maroon-deep active:scale-[0.98] disabled:opacity-60 sm:px-8 sm:py-3.5 sm:text-base"
          >
            <Sparkles className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            <span>{isOpening ? "Opening Invitation..." : "Open Invitation"}</span>
          </button>

          <p className="font-serif text-xs text-ivory/75">
            {weddingConfig.hosts.grandparents} &amp; {weddingConfig.hosts.familyName}
          </p>
        </div>
      </div>

      {/* Bottom footer hint */}
      <p className="z-20 text-center font-serif text-[11px] tracking-widest text-gold-bright/75 uppercase">
        {weddingConfig.mainCelebration.dateDisplay} &bull; Bahadurgarh
      </p>
    </div>
  );
}
