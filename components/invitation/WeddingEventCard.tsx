"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import type { WeddingEvent } from "@/config/wedding";
import { CalendarButton } from "@/components/common/CalendarButton";
import { GoogleMapsButton } from "@/components/common/GoogleMapsButton";
import { LUXURY_EASE, viewportOnce } from "@/lib/animations";

function CeremonyIcon({ category }: { category: WeddingEvent["category"] }) {
  switch (category) {
    case "haldi-mehndi":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7 text-maroon" fill="none">
          <path
            d="M18 6C15 11 15 15 18 18C21 15 21 11 18 6Z"
            fill="#DFC07C"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8 19H28C27 25 23 29 18 29C13 29 9 25 8 19Z"
            fill="#FCF8EE"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M12 19C14 16 22 16 24 19" stroke="#C29B4E" strokeWidth="1.3" />
        </svg>
      );
    case "bhat-chak":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7 text-maroon" fill="none">
          <circle cx="18" cy="20" r="9" stroke="currentColor" strokeWidth="1.5" fill="#FAF2DE" />
          <circle cx="18" cy="20" r="3" stroke="#C29B4E" strokeWidth="1.4" />
          <path d="M18 11V29M9 20H27M11.6 13.6L24.4 26.4M24.4 13.6L11.6 26.4" stroke="#C29B4E" strokeWidth="1.1" />
          <path d="M13 8H23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "ghudchadi":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7 text-maroon" fill="none">
          <path
            d="M11 28L13 18L10 15L15 9L20 11L25 10L23 15C25 18 25 23 24 28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#FAF2DE"
          />
          <circle cx="17.5" cy="13.5" r="1.1" fill="currentColor" />
          <path d="M9 28H27" stroke="#C29B4E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "reception":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7 text-maroon" fill="none">
          <path
            d="M18 6C16 10 16 13 18 15C20 13 20 10 18 6Z"
            fill="#DFC07C"
            stroke="#97742F"
            strokeWidth="1.2"
          />
          <path
            d="M7 20C10 27 26 27 29 20H7Z"
            fill="#FAF2DE"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M13 29H23" stroke="#C29B4E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

interface WeddingEventCardProps {
  event: WeddingEvent;
  index: number;
}

export function WeddingEventCard({ event, index }: WeddingEventCardProps) {
  const isLeftOnDesktop = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.75, delay: index * 0.08, ease: LUXURY_EASE }}
      className={`relative flex w-full items-stretch md:w-1/2 ${
        isLeftOnDesktop
          ? "md:self-start md:pr-10"
          : "md:self-end md:pl-10"
      }`}
    >
      {/* Timeline Node Dot */}
      <span
        aria-hidden="true"
        className={`absolute top-8 -left-[29px] z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-ivory shadow-sm md:top-10 ${
          isLeftOnDesktop
            ? "md:-right-[10px] md:left-auto"
            : "md:-left-[10px]"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-maroon" />
      </span>

      <div className="w-full rounded-[22px] border border-maroon/30 bg-ivory p-2 shadow-[0_18px_40px_-18px_rgba(78,15,17,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon/55 hover:shadow-[0_24px_50px_-18px_rgba(78,15,17,0.22)]">
        <div className="flex h-full flex-col justify-between rounded-[16px] border border-gold/75 bg-ivory/95 p-5 sm:p-6">
          <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-caps text-[10px] tracking-[0.24em] text-gold-deep uppercase">
                  {event.dayDisplay}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold italic text-maroon sm:text-3xl">
                  {event.title}
                </h3>
                {event.hindiTitle && (
                  <p className="mt-0.5 font-devanagari text-sm font-semibold text-maroon-soft">
                    ({event.hindiTitle})
                  </p>
                )}
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/70 bg-ivory-deep/75">
                <CeremonyIcon category={event.category} />
              </div>
            </div>

            {event.ceremonyNote && (
              <p className="mt-3 font-serif text-xs leading-relaxed text-muted sm:text-[13px]">
                {event.ceremonyNote}
              </p>
            )}

            {/* Date, Time & Venue */}
            <div className="mt-5 space-y-2.5 border-t border-gold/40 pt-4 font-serif text-xs text-ink/90 sm:text-sm">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span className="font-medium">
                  {event.dayDisplay}, {event.dateDisplay}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span className="font-medium text-maroon">{event.timeDisplay}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-ink">{event.venueName}</p>
                  <p className="text-muted">{event.venueAddress}</p>
                  {event.landmark && (
                    <p className="mt-0.5 text-xs italic text-maroon-soft">
                      {event.landmark}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Per-Event Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
            <CalendarButton
              event={{
                id: event.id,
                title: event.title,
                startDateIso: event.startDateIso,
                endDateIso: event.endDateIso,
                venueName: event.venueName,
                venueAddress: event.venueAddress,
                landmark: event.landmark,
              }}
              className="flex-1 sm:flex-none"
            />
            <GoogleMapsButton
              venue={{
                venueName: event.venueName,
                venueAddress: event.venueAddress,
                landmark: event.landmark,
              }}
              mode="directions"
              className="flex-1 sm:flex-none"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
