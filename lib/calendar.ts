import { toUtcCalendarStamp } from "@/lib/date";
import { weddingConfig } from "@/config/wedding";

export interface CalendarEventInput {
  id: string;
  title: string;
  startDateIso: string;
  endDateIso: string;
  venueName: string;
  venueAddress: string;
  landmark?: string;
  description?: string;
}

/**
 * Escapes special characters per RFC 5545 for iCalendar (.ics) properties.
 */
export function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

/**
 * Builds full location string from verified venue details.
 */
export function formatEventLocation(event: CalendarEventInput): string {
  return [event.venueName, event.venueAddress, event.landmark]
    .filter(Boolean)
    .join(", ");
}

/**
 * Generates a prefilled Google Calendar URL using UTC timestamps derived from
 * the verified +05:30 IST dates, plus `ctz=Asia/Kolkata`.
 */
export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const location = formatEventLocation(event);
  const start = toUtcCalendarStamp(event.startDateIso);
  const end = toUtcCalendarStamp(event.endDateIso);
  const summary = `${event.title} — ${weddingConfig.couple.groom.name} & ${weddingConfig.couple.bride.name}`;
  const description =
    event.description ??
    `${weddingConfig.invocations.divineBlessing} You are cordially invited to the ${event.title} of ${weddingConfig.couple.groom.name} & ${weddingConfig.couple.bride.name}. Hosted by ${weddingConfig.hosts.familyName}.`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: summary,
    dates: `${start}/${end}`,
    details: description,
    location,
    ctz: weddingConfig.mainCelebration.timezone,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates RFC 5545 compliant .ics file content compatible with Apple Calendar,
 * Outlook, and Android/Google Calendar apps without requiring user sign-in.
 */
export function buildIcsContent(event: CalendarEventInput): string {
  const location = formatEventLocation(event);
  const start = toUtcCalendarStamp(event.startDateIso);
  const end = toUtcCalendarStamp(event.endDateIso);
  const stamp = toUtcCalendarStamp(new Date().toISOString());
  const summary = `${event.title} — ${weddingConfig.couple.groom.name} & ${weddingConfig.couple.bride.name}`;
  const description =
    event.description ??
    `Cordial invitation to ${event.title} of ${weddingConfig.couple.groom.name} (${weddingConfig.couple.groom.parents}) & ${weddingConfig.couple.bride.name} (${weddingConfig.couple.bride.parents}). Venue: ${location}. Contacts: ${weddingConfig.hosts.phoneNumbers.join(", ")}.`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sahil Weds Mudra//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-sahil-mudra-2027@wedding-invite`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

/**
 * Triggers browser download of a generated .ics calendar file.
 */
export function downloadIcsFile(event: CalendarEventInput): void {
  const content = buildIcsContent(event);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${event.id}-sahil-weds-mudra.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
