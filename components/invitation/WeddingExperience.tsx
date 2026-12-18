"use client";

import React, { useState, useEffect, useCallback } from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { OpeningAnimation } from "@/components/invitation/OpeningAnimation";
import { WeddingHero } from "@/components/invitation/WeddingHero";
import { WeddingCountdown } from "@/components/invitation/WeddingCountdown";
import { InvitationMessage } from "@/components/invitation/InvitationMessage";
import { WeddingTimeline } from "@/components/invitation/WeddingTimeline";
import { PhotoGallery } from "@/components/invitation/PhotoGallery";
import { VenueSection } from "@/components/invitation/VenueSection";
import { RSVPForm } from "@/components/invitation/RSVPForm";
import { FloatingNav } from "@/components/invitation/FloatingNav";
import { WeddingFooter } from "@/components/invitation/WeddingFooter";
import { weddingAudio } from "@/lib/audio";

export function WeddingExperience() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  // Music is always ON at full volume (1.0) while the user is on this tab,
  // and automatically stops whenever the user switches tabs or leaves the page.
  useEffect(() => {
    let cancelled = false;
    weddingAudio.setVolume(1.0);

    const cleanupGestureListeners = () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("touchend", handleInteraction);
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };

    const tryStartIfVisible = (fromGesture: boolean) => {
      if (cancelled || document.hidden || weddingAudio.getIsPlaying()) {
        if (weddingAudio.getIsPlaying()) cleanupGestureListeners();
        return;
      }
      void weddingAudio.start(fromGesture).then((started) => {
        if (!cancelled && started) {
          cleanupGestureListeners();
        }
      });
    };

    const handleInteraction = () => {
      tryStartIfVisible(true);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        weddingAudio.stop();
      } else {
        tryStartIfVisible(true);
      }
    };

    const handlePageHide = () => {
      weddingAudio.stop();
    };

    const handlePageShow = () => {
      if (!document.hidden) {
        tryStartIfVisible(true);
      }
    };

    // Attempt immediate playback on start if tab is visible
    if (!document.hidden) {
      tryStartIfVisible(false);
    }

    window.addEventListener("pointerdown", handleInteraction, { passive: true });
    window.addEventListener("touchend", handleInteraction, { passive: true });
    window.addEventListener("click", handleInteraction, { passive: true });
    window.addEventListener("keydown", handleInteraction, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      cancelled = true;
      cleanupGestureListeners();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("pageshow", handlePageShow);
      weddingAudio.stop();
    };
  }, []);

  const handleStartOnOpen = useCallback(() => {
    if (!document.hidden && !weddingAudio.getIsPlaying()) {
      void weddingAudio.start(true);
    }
  }, []);

  return (
    <PageTransition>
      {!envelopeOpened && (
        <OpeningAnimation
          onBeforeOpen={handleStartOnOpen}
          onOpened={() => setEnvelopeOpened(true)}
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
        <WeddingFooter onReplayEnvelope={() => setEnvelopeOpened(false)} />
      </main>
    </PageTransition>
  );
}
