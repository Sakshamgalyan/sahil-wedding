"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { InvitationEnvelope } from "@/components/invitation/InvitationEnvelope";
import { FloatingPetals } from "@/components/animations/FloatingPetals";
import { GoldParticles } from "@/components/animations/GoldParticles";
import { weddingAudio } from "@/lib/audio";

interface OpeningAnimationProps {
  onBeforeOpen?: () => void;
  onOpened: () => void;
}

export function OpeningAnimation({
  onBeforeOpen,
  onOpened,
}: OpeningAnimationProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const ivoryWashRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const sealRingRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pocketRef = useRef<HTMLDivElement>(null);

  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Entrance timeline on mount
  useEffect(() => {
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
          { opacity: 0, scale: 0.91, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.9 },
          "-=0.35"
        )
        .fromTo(
          sealRef.current,
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "back.out(1.6)" },
          "-=0.45"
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

    // Synchronize music start + auspicious chime right with the opening sequence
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

    // 1. Wax seal breaks with expanding golden halo
    tl.to(
      sealRingRef.current,
      {
        scale: 2.3,
        opacity: 0.9,
        duration: 0.35,
        ease: "power2.out",
      },
      0
    )
      .to(
        sealRingRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
        },
        0.25
      )
      .to(
        sealRef.current,
        {
          scale: 1.2,
          opacity: 0,
          duration: 0.42,
          ease: "power2.in",
        },
        0.04
      )
      // 2. Envelope flap opens with smooth 3D rotation
      .to(
        flapRef.current,
        {
          rotateX: -178,
          duration: 0.78,
          ease: "power3.inOut",
        },
        0.25
      )
      // Drop flap behind card once opened
      .set(flapRef.current, { zIndex: 5 })
      // 3. Invitation card rises out and expands toward the viewer while pocket recedes
      .to(
        cardRef.current,
        {
          y: -102,
          scale: 1.07,
          duration: 0.78,
          ease: "power3.out",
        },
        0.72
      )
      .to(
        pocketRef.current,
        {
          opacity: 0.35,
          y: 26,
          duration: 0.65,
          ease: "power2.out",
        },
        0.78
      )
      // 4. Warm ivory wedding paper wash rises seamlessly into the Hero card
      .to(
        ivoryWashRef.current,
        {
          opacity: 1,
          duration: 0.62,
          ease: "power2.inOut",
        },
        1.18
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.42,
          ease: "power2.out",
        },
        1.68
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
      <FloatingPetals className="opacity-65" />
      <GoldParticles />
      <InvitationEnvelope
        envelopeRef={envelopeRef}
        flapRef={flapRef}
        sealRef={sealRef}
        sealRingRef={sealRingRef}
        cardRef={cardRef}
        pocketRef={pocketRef}
        onOpen={handleOpen}
        isOpening={isOpening}
      />
      {/* Seamless warm ivory wash bridging envelope card into the main invitation */}
      <div
        ref={ivoryWashRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-ivory opacity-0"
      />
    </div>
  );
}
