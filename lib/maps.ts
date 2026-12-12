export interface MapsVenueQuery {
  venueName: string;
  venueAddress: string;
  landmark?: string;
}

function buildVenueSearchQuery({ venueName, venueAddress, landmark }: MapsVenueQuery): string {
  const parts: string[] = [];
  const normalizedAddress = venueAddress.toLowerCase();
  if (venueName && !normalizedAddress.startsWith(venueName.toLowerCase())) {
    parts.push(venueName);
  }
  if (venueAddress) parts.push(venueAddress);
  if (landmark && !normalizedAddress.includes(landmark.toLowerCase())) {
    parts.push(landmark);
  }
  return parts.join(", ");
}

/**
 * Returns a verified Google Maps search URL using exact invitation address details
 * (never inventing coordinates).
 */
export function buildGoogleMapsSearchUrl(venue: MapsVenueQuery): string {
  const query = buildVenueSearchQuery(venue);
  const params = new URLSearchParams({
    api: "1",
    query,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/**
 * Returns a Google Maps directions URL with destination pre-filled from exact
 * invitation venue address.
 */
export function buildGoogleMapsDirectionsUrl(venue: MapsVenueQuery): string {
  const destination = buildVenueSearchQuery(venue);
  const params = new URLSearchParams({
    api: "1",
    destination,
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Returns an embeddable Google Maps query URL (no API key required) using the
 * exact verified address string. Falls back cleanly in UI if iframe fails.
 */
export function buildGoogleMapsEmbedUrl(venue: MapsVenueQuery): string {
  const query = buildVenueSearchQuery(venue);
  const params = new URLSearchParams({
    q: query,
    t: "",
    z: "15",
    ie: "UTF8",
    iwloc: "",
    output: "embed",
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}
