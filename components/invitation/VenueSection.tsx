"use client";

import React, { useState } from "react";
import { MapPin, Clock, Phone, Home, Train } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { OrnamentalFrame } from "@/components/common/OrnamentalFrame";
import { SectionDivider } from "@/components/common/SectionDivider";
import { GoogleMapsButton } from "@/components/common/GoogleMapsButton";
import { buildGoogleMapsEmbedUrl } from "@/lib/maps";

export function VenueSection() {
  const [mapError, setMapError] = useState(false);

  const receptionVenue = {
    venueName: weddingConfig.mainCelebration.venue.name,
    venueAddress: weddingConfig.mainCelebration.venue.fullAddress,
    landmark: weddingConfig.mainCelebration.venue.landmark,
  };

  const residenceVenue = {
    venueName: "Godwal Residence",
    venueAddress: weddingConfig.hosts.address,
  };

  const embedUrl =
    weddingConfig.mainCelebration.venue.googleMapsEmbedUrl ??
    buildGoogleMapsEmbedUrl(receptionVenue);

  const { nearbyHotels, parkingInfo, travelInstructions } =
    weddingConfig.optionalTravelNotes;

  return (
    <section
      id="venue"
      aria-label="Venue and Travel Details"
      className="relative bg-ivory-deep/55 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal preset="fadeUp" className="text-center">
          <p className="font-caps text-xs tracking-[0.28em] text-gold-deep uppercase">
            Celebration Venue
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold italic text-maroon sm:text-5xl">
            Where We Gather
          </h2>
          <SectionDivider className="my-7" />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Verified Venue Details */}
          <ScrollReveal preset="fadeUp" className="lg:col-span-6">
            <OrnamentalFrame
              className="h-full"
              innerClassName="flex h-full flex-col justify-between"
            >
              <div>
                <p className="font-caps text-[10px] tracking-[0.24em] text-gold-deep uppercase">
                  Reception Ceremony Venue
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold italic text-maroon sm:text-4xl">
                  {weddingConfig.mainCelebration.venue.name}
                </h3>

                <div className="mt-5 space-y-3.5 font-serif text-sm text-ink/90">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-maroon"
                      aria-hidden="true"
                    />
                    <div>
                      <p>{weddingConfig.mainCelebration.venue.addressLine1}</p>
                      <p>{weddingConfig.mainCelebration.venue.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Train
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-maroon-soft">
                        {weddingConfig.mainCelebration.venue.landmark}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        Opposite Shopping Complex, Sector-6 &bull; Near Brigadier Metro Station
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <p>
                      {weddingConfig.mainCelebration.dateDisplay} &bull;{" "}
                      <span className="font-semibold text-maroon">
                        {weddingConfig.mainCelebration.dinnerTimeDisplay}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Pre-reception Residence Info */}
                <div className="mt-6 rounded-2xl border border-gold/55 bg-ivory-deep/65 p-4">
                  <div className="flex items-start gap-2.5">
                    <Home
                      className="mt-0.5 h-4 w-4 shrink-0 text-maroon"
                      aria-hidden="true"
                    />
                    <div className="font-serif text-xs sm:text-sm">
                      <p className="font-semibold text-maroon">
                        Family Residence (Haldi, Mehndi, Bhat, Chak &amp; Ghudchadi)
                      </p>
                      <p className="mt-0.5 text-ink/85">
                        {weddingConfig.hosts.address}
                      </p>
                      <div className="mt-2.5">
                        <GoogleMapsButton
                          venue={residenceVenue}
                          mode="directions"
                          label="Directions to Residence"
                          className="py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Family Contacts */}
                <div className="mt-5 border-t border-gold/40 pt-4">
                  <p className="flex items-center gap-2 font-caps text-[10px] tracking-[0.22em] text-gold-deep uppercase">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Family Contact</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {weddingConfig.hosts.phoneNumbers.map((num) => (
                      <a
                        key={num}
                        href={`tel:+91${num}`}
                        className="rounded-full border border-gold/60 bg-ivory px-3 py-1 font-serif text-xs text-maroon transition-colors hover:bg-maroon hover:text-ivory"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Only render optional notes when supplied by owner */}
                {(nearbyHotels || parkingInfo || travelInstructions) && (
                  <div className="mt-5 space-y-2 border-t border-gold/40 pt-4 font-serif text-xs text-ink/85">
                    {nearbyHotels && <p>{nearbyHotels}</p>}
                    {parkingInfo && <p>{parkingInfo}</p>}
                    {travelInstructions && <p>{travelInstructions}</p>}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 pt-2">
                <GoogleMapsButton
                  venue={receptionVenue}
                  mode="directions"
                  variant="primary"
                  className="flex-1 sm:flex-none"
                />
                <GoogleMapsButton
                  venue={receptionVenue}
                  mode="search"
                  label="Open in Google Maps"
                  className="flex-1 sm:flex-none"
                />
              </div>
            </OrnamentalFrame>
          </ScrollReveal>

          {/* Right: Embedded Google Maps Preview with Safe Fallback */}
          <ScrollReveal preset="fadeUp" delay={0.12} className="lg:col-span-6">
            <div className="flex h-full min-h-[340px] flex-col overflow-hidden rounded-[26px] border-2 border-maroon bg-ivory p-2.5 royal-card-shadow">
              <div className="relative flex-1 overflow-hidden rounded-[18px] border border-gold/80 bg-ivory-deep">
                {!mapError ? (
                  <iframe
                    title="Community Centre Sector-6 Bahadurgarh Map"
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onError={() => setMapError(true)}
                    className="h-full min-h-[320px] w-full border-0"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-6 text-center">
                    <MapPin className="h-9 w-9 text-maroon" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-2xl font-semibold italic text-maroon">
                      {weddingConfig.mainCelebration.venue.name}
                    </h3>
                    <p className="mt-2 max-w-sm font-serif text-sm text-muted">
                      {weddingConfig.mainCelebration.venue.fullAddress}
                    </p>
                    <div className="mt-5">
                      <GoogleMapsButton
                        venue={receptionVenue}
                        mode="directions"
                        variant="primary"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
