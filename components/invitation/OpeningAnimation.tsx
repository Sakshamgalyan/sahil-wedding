"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { InvitationEnvelope } from "@/components/invitation/InvitationEnvelope";
import { GoldParticles } from "@/components/animations/GoldParticles";
import { weddingAudio } from "@/lib/audio";

interface OpeningAnimationProps {
  onBeforeOpen?: () => void;
  onOpened: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function OpeningAnimation({
  onBeforeOpen,
  onOpened,
  isMusicPlaying,
  onToggleMusic,
}: OpeningAnimationProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Entrance timeline on mount
  useEffect(() => {
    // Lock scroll behind the envelope overlay while visible
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (prefersReducedMotion) {
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.7 }
      )
        .fromTo(
          envelopeRef.current,
          { opacity: 0, scale: 0.92, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.85 },
          "-=0.35"
        )
        .fromTo(
          sealRef.current,
          { opacity: 0, scale: 0.72 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "back.out(1.6)" },
          "-=0.4"
        );
    }, overlayRef);

    return () => {
      document.body.style.overflow = previousOverflow;
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Trigger music & wax-seal chime immediately inside user gesture
    onBeforeOpen?.();
    weddingAudio.playSealChime();

    if (prefersReducedMotion) {
      document.body.style.overflow = "";
      onOpened();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        onOpened();
      },
    });

    // 5. Wax seal breaks/fades
    tl.to(sealRef.current, {
      scale: 1.18,
      opacity: 0,
      duration: 0.42,
      ease: "power2.in",
    })
      // 6. 3D envelope flap opens
      .to(
        flapRef.current,
        {
          rotateX: -178,
          duration: 0.78,
          ease: "power3.inOut",
        },
        "-=0.12"
      )
      // Drop flap behind card once past 90 degrees
      .set(flapRef.current, { zIndex: 5 })
      // 7. Invitation card slides upward smoothly
      .to(
        cardRef.current,
        {
          y: -86,
          scale: 1.04,
          duration: 0.72,
          ease: "power3.out",
        },
        "-=0.25"
      )
      // 8. Whole overlay dissolves smoothly into the ivory wedding hero
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.7,
          ease: "power2.inOut",
        },
        "+=0.15"
      );
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      className="fixed inset-0 z-50 overflow-y-auto bg-[radial-gradient(circle_at_top,_#7d1c20_0%,_#4b0e11_62%,_#2e0709_100%)] text-ivory"
    >
      <GoldParticles />
      <InvitationEnvelope
        envelopeRef={envelopeRef}
        flapRef={flapRef}
        sealRef={sealRef}
        cardRef={cardRef}
        onOpen={handleOpen}
        isOpening={isOpening}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={onToggleMusic}
      />
    </div>
  );
}
