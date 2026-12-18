"use client";

import React from "react";
import { CalendarDays } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionDivider } from "@/components/common/SectionDivider";
import { SwastikaMotif } from "@/components/common/Motifs";
import { WeddingEventCard } from "@/components/invitation/WeddingEventCard";

const scheduleHighlights = [
  {
    date: "Sunday, 24 Jan",
    summary: "Haldi & Mehndi (10:00 AM)",
    venue: "Godwal Residence",
  },
  {
    date: "Wednesday, 27 Jan",
    summary: "Bhat & Chak (9:00 AM) • Ghudchadi (2:00 PM)",
    venue: "Godwal Residence",
  },
  {
    date: "Sunday, 31 Jan",
    summary: "Reception & Dinner (6:00 PM)",
    venue: "Community Centre, Sector-6",
  },
];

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
            Join us across each auspicious celebration as we honour tradition and
            celebrate {weddingConfig.mainCelebration.subtitle}.
          </p>
          <SectionDivider className="my-7" />
        </ScrollReveal>

        {/* At-a-Glance Schedule Summary */}
        <ScrollReveal preset="fadeUp" delay={0.08}>
          <div className="mb-12 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {scheduleHighlights.map((item) => (
              <div
                key={item.date}
                className="rounded-2xl border border-gold/65 bg-ivory/95 px-4 py-3.5 text-center shadow-xs"
              >
                <p className="inline-flex items-center gap-1.5 font-caps text-[10px] tracking-[0.2em] text-gold-deep uppercase">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.date}</span>
                </p>
                <p className="mt-1 font-serif text-xs font-semibold text-maroon sm:text-sm">
                  {item.summary}
                </p>
                <p className="mt-0.5 font-serif text-[11px] text-muted">
                  {item.venue}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Timeline Track */}
        <div className="relative mt-8 pl-7 md:pl-0">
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
