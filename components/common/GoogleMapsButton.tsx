import React from "react";
import { MapPin, Navigation } from "lucide-react";
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  type MapsVenueQuery,
} from "@/lib/maps";

interface GoogleMapsButtonProps {
  venue: MapsVenueQuery;
  mode?: "directions" | "search";
  label?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export function GoogleMapsButton({
  venue,
  mode = "directions",
  label,
  variant = "outline",
  className = "",
}: GoogleMapsButtonProps) {
  const href =
    mode === "directions"
      ? buildGoogleMapsDirectionsUrl(venue)
      : buildGoogleMapsSearchUrl(venue);

  const defaultLabel = mode === "directions" ? "Get Directions" : "View on Map";

  const styleClasses =
    variant === "primary"
      ? "bg-maroon text-ivory border border-maroon hover:bg-maroon-deep"
      : "bg-ivory text-maroon border border-gold/80 hover:border-maroon hover:bg-ivory-deep";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-serif text-xs font-medium tracking-wide transition-colors duration-200 sm:text-sm ${styleClasses} ${className}`}
    >
      {mode === "directions" ? (
        <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{label ?? defaultLabel}</span>
    </a>
  );
}
