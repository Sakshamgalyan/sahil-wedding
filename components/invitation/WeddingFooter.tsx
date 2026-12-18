"use client";

import React from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionDivider } from "@/components/common/SectionDivider";
import { CalendarButton } from "@/components/common/CalendarButton";
import { GoogleMapsButton } from "@/components/common/GoogleMapsButton";
import { DownloadPdfButton } from "@/components/common/DownloadPdfButton";
import { SwastikaMotif } from "@/components/common/Motifs";

interface WeddingFooterProps {
  onReplayEnvelope?: () => void;
}

export function WeddingFooter({ onReplayEnvelope }: WeddingFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const receptionEvent = weddingConfig.events.find(
    (e) => e.category === "reception"
  )!;

  return (
    <footer
      aria-label="Closing Invitation"
      className="relative overflow-hidden border-t border-gold/55 bg-maroon-deep px-4 py-16 text-ivory sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal preset="fadeUp">
          <div className="inline-flex items-center gap-2 text-gold-bright">
            <SwastikaMotif className="h-4 w-4" />
            <span className="font-caps text-[11px] tracking-[0.28em] uppercase">
              {weddingConfig.mainCelebration.subtitle}
            </span>
            <SwastikaMotif className="h-4 w-4" />
          </div>

          <h2 className="mt-4 font-display text-4xl font-bold italic text-ivory sm:text-5xl">
            {weddingConfig.couple.groom.name} &amp;{" "}
            {weddingConfig.couple.bride.name}
          </h2>

          <p className="mt-2 font-serif text-sm text-gold-bright">
            {weddingConfig.mainCelebration.dateDisplay} &bull;{" "}
            {weddingConfig.mainCelebration.dinnerTimeDisplay}
          </p>

          <SectionDivider variant="gold" className="my-7" />

          <p className="mx-auto max-w-xl font-serif text-sm leading-relaxed text-ivory/90 sm:text-base">
            {weddingConfig.invitationMessage.closingMessage}
          </p>

          <p className="mt-4 font-serif text-xs text-gold-bright/90 sm:text-sm">
            {weddingConfig.invitationMessage.awaitingText}
          </p>

          <p className="mt-2 font-serif text-xs text-ivory/75">
            {weddingConfig.mainCelebration.venue.name},{" "}
            {weddingConfig.mainCelebration.venue.addressLine1}{" "}
            {weddingConfig.mainCelebration.venue.addressLine2}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <DownloadPdfButton variant="gold" />
            <CalendarButton
              event={{
                id: receptionEvent.id,
                title: receptionEvent.title,
                startDateIso: receptionEvent.startDateIso,
                endDateIso: receptionEvent.endDateIso,
                venueName: receptionEvent.venueName,
                venueAddress: receptionEvent.venueAddress,
                landmark: receptionEvent.landmark,
              }}
              label="Save Reception Date"
            />
            <GoogleMapsButton
              venue={{
                venueName: receptionEvent.venueName,
                venueAddress: receptionEvent.venueAddress,
                landmark: receptionEvent.landmark,
              }}
              mode="directions"
            />
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-transparent px-4 py-2.5 font-serif text-xs font-medium text-ivory transition-colors hover:bg-gold hover:text-maroon-deep sm:text-sm"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              <span>Return to Top</span>
            </button>
            {onReplayEnvelope && (
              <button
                type="button"
                onClick={onReplayEnvelope}
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-transparent px-4 py-2.5 font-serif text-xs font-medium text-gold-bright transition-colors hover:border-gold hover:bg-gold/15 sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Envelope</span>
              </button>
            )}
          </div>

          <p className="mt-10 font-serif text-[11px] text-ivory/65">
            Contacts: {weddingConfig.hosts.phoneNumbers.join(" • ")}
          </p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
