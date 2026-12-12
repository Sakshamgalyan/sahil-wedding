"use client";

import React from "react";
import { weddingConfig } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionDivider } from "@/components/common/SectionDivider";
import { SwastikaMotif } from "@/components/common/Motifs";
import { WeddingEventCard } from "@/components/invitation/WeddingEventCard";

export function WeddingTimeline() {
  return (
    <section
      id="programme"
      aria-label="Wedding Programme and Events"
      className="relative bg-ivory-deep/50 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal preset="fadeUp" className="text-center">
          <div className="inline-flex items-center gap-2 text-maroon">
            <SwastikaMotif className="h-4 w-4" />
            <span className="font-caps text-xs tracking-[0.28em] text-gold-deep uppercase">
              Shubh Vivah Karyakram
            </span>
            <SwastikaMotif className="h-4 w-4" />
          </div>
          <h2 className="mt-2 font-display text-4xl font-semibold italic text-maroon sm:text-5xl">
            Wedding Programme
          </h2>
          <p className="mx-auto mt-2 max-w-xl font-serif text-sm text-muted sm:text-base">
            Join us across each sacred celebration as we honour tradition and
            celebrate {weddingConfig.mainCelebration.subtitle}.
          </p>
          <SectionDivider className="my-7" />
        </ScrollReveal>

        {/* Timeline Track: left-aligned vertical rail on mobile, centered alternating rail on desktop */}
        <div className="relative mt-10 pl-7 md:pl-0">
          {/* Gold vertical connecting line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-0.5 bg-gradient-to-b from-gold/30 via-gold to-gold/30 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="flex flex-col gap-8 md:gap-10">
            {weddingConfig.events.map((event, index) => (
              <WeddingEventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
