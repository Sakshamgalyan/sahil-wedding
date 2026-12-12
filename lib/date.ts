import { format } from "date-fns";

export interface CountdownState {
  status: "upcoming" | "today" | "celebrated";
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Formats an ISO date string into UTC calendar stamp `yyyyMMddTHHmmssZ`.
 */
export function toUtcCalendarStamp(isoString: string): string {
  const date = new Date(isoString);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(date.getUTCSeconds()).padStart(2, "0");
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
}

/**
 * Formats an ISO date string for display in India Standard Time (Asia/Kolkata).
 */
export function formatIstDate(isoString: string, pattern = "EEEE, do MMMM yyyy"): string {
  const date = new Date(isoString);
  // Shift to IST (+05:30) safely regardless of viewer browser timezone
  const utcMillis = date.getTime() + date.getTimezoneOffset() * 60_000;
  const istDate = new Date(utcMillis + 330 * 60_000);
  return format(istDate, pattern);
}

/**
 * Computes accurate remaining time until the main wedding/reception target
 * using epoch millisecond comparison (timezone-safe via explicit ISO offset).
 */
export function calculateCountdown(
  targetIso: string,
  endIso: string,
  nowMs: number = Date.now()
): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const endMs = new Date(endIso).getTime();

  if (nowMs >= endMs) {
    return {
      status: "celebrated",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  if (nowMs >= targetMs) {
    return {
      status: "today",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const diffSeconds = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;

  return {
    status: "upcoming",
    days,
    hours,
    minutes,
    seconds,
  };
}
