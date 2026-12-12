"use client";

import React, { useState, useRef, useEffect } from "react";
import { CalendarPlus, Download, ExternalLink, ChevronDown } from "lucide-react";
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  type CalendarEventInput,
} from "@/lib/calendar";

interface CalendarButtonProps {
  event: CalendarEventInput;
  label?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export function CalendarButton({
  event,
  label = "Add to Calendar",
  variant = "outline",
  className = "",
}: CalendarButtonProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const googleUrl = buildGoogleCalendarUrl(event);

  const baseButtonClasses =
    variant === "primary"
      ? "bg-maroon text-ivory border border-maroon hover:bg-maroon-deep"
      : "bg-ivory text-maroon border border-maroon/35 hover:border-maroon hover:bg-ivory-deep";

  return (
    <div ref={menuRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 font-serif text-xs font-medium tracking-wide transition-colors duration-200 sm:text-sm ${baseButtonClasses}`}
      >
        <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 left-0 z-30 mt-2 min-w-[220px] rounded-2xl border border-gold/70 bg-ivory p-1.5 shadow-xl sm:left-auto"
        >
          <a
            role="menuitem"
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left font-serif text-xs text-ink transition-colors hover:bg-ivory-deep sm:text-sm"
          >
            <span>Google Calendar</span>
            <ExternalLink className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
          </a>

          <button
            role="menuitem"
            type="button"
            onClick={() => {
              downloadIcsFile(event);
              setOpen(false);
            }}
            className="flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left font-serif text-xs text-ink transition-colors hover:bg-ivory-deep sm:text-sm"
          >
            <span>Apple / Outlook (.ics)</span>
            <Download className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
