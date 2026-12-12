"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { OpeningAnimation } from "@/components/invitation/OpeningAnimation";
import { WeddingHero } from "@/components/invitation/WeddingHero";
import { WeddingCountdown } from "@/components/invitation/WeddingCountdown";
import { InvitationMessage } from "@/components/invitation/InvitationMessage";
import { WeddingTimeline } from "@/components/invitation/WeddingTimeline";
import { PhotoGallery } from "@/components/invitation/PhotoGallery";
import { VenueSection } from "@/components/invitation/VenueSection";
import { RSVPForm } from "@/components/invitation/RSVPForm";
import { MusicPlayer } from "@/components/invitation/MusicPlayer";
import { FloatingNav } from "@/components/invitation/FloatingNav";
import { WeddingFooter } from "@/components/invitation/WeddingFooter";
import { weddingAudio } from "@/lib/audio";

const MUSIC_PREF_KEY = "sahil_mudra_music_pref";

export function WeddingExperience() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  // Music is ON by default at start; tracks active playback vs user mute cleanly
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const [volume, setVolume] = useState(0.35);
  const userMutedRef = useRef(false);

  // Start music automatically on mount when browser permits autoplay,
  // and unlock immediately on the first user gesture anywhere on the page.
  useEffect(() => {
    let cancelled = false;

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("touchend", handleFirstInteraction);
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    const tryStartAudio = (fromGesture: boolean) => {
      if (userMutedRef.current || weddingAudio.getIsPlaying()) {
        if (weddingAudio.getIsPlaying()) cleanupListeners();
        return;
      }
      void weddingAudio.start(fromGesture).then((started) => {
        if (!cancelled && started) {
          setIsMusicPlaying(true);
          cleanupListeners();
        }
      });
    };

    const handleFirstInteraction = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-music-toggle="true"]')) {
        return;
      }
      tryStartAudio(true);
    };

    try {
      const savedPref = sessionStorage.getItem(MUSIC_PREF_KEY);
      if (savedPref === "muted") {
        userMutedRef.current = true;
      }
      const savedVol = sessionStorage.getItem(`${MUSIC_PREF_KEY}_vol`);
      if (savedVol) {
        const parsed = Number(savedVol);
        if (!Number.isNaN(parsed)) {
          weddingAudio.setVolume(parsed);
          window.setTimeout(() => {
            if (!cancelled) setVolume(parsed);
          }, 0);
        }
      }
    } catch {
      // Ignore storage errors
    }

    // Attempt immediate autoplay on start
    tryStartAudio(false);

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("touchend", handleFirstInteraction, { passive: true });
    window.addEventListener("click", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction, { passive: true });

    return () => {
      cancelled = true;
      cleanupListeners();
      weddingAudio.stop();
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (weddingAudio.getIsPlaying()) {
      userMutedRef.current = true;
      weddingAudio.stop();
      setIsMusicPlaying(false);
      try {
        sessionStorage.setItem(MUSIC_PREF_KEY, "muted");
      } catch {
        // Ignore
      }
    } else {
      userMutedRef.current = false;
      const started = await weddingAudio.start(true);
      setIsMusicPlaying(started);
      try {
        sessionStorage.setItem(MUSIC_PREF_KEY, started ? "playing" : "muted");
      } catch {
        // Ignore
      }
    }
  }, []);

  const handleStartOnOpen = useCallback(() => {
    if (!userMutedRef.current && !weddingAudio.getIsPlaying()) {
      void weddingAudio.start(true).then((started) => {
        if (started) {
          setIsMusicPlaying(true);
        }
      });
    }
  }, []);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    weddingAudio.setVolume(nextVolume);
    try {
      sessionStorage.setItem(`${MUSIC_PREF_KEY}_vol`, String(nextVolume));
    } catch {
      // Ignore
    }
  }, []);

  return (
    <PageTransition>
      {!envelopeOpened && (
        <OpeningAnimation
          onBeforeOpen={handleStartOnOpen}
          onOpened={() => setEnvelopeOpened(true)}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
        />
      )}

      {envelopeOpened && <FloatingNav />}

      <main
        id="main-content"
        aria-hidden={!envelopeOpened}
        className="flex min-h-screen flex-col"
      >
        <WeddingHero isRevealed={envelopeOpened} />
        <WeddingCountdown />
        <InvitationMessage />
        <WeddingTimeline />
        <PhotoGallery />
        <VenueSection />
        <RSVPForm />
        <WeddingFooter />
      </main>

      {envelopeOpened && (
        <MusicPlayer
          isPlaying={isMusicPlaying}
          volume={volume}
          onToggle={handleToggleMusic}
          onVolumeChange={handleVolumeChange}
        />
      )}
    </PageTransition>
  );
}
