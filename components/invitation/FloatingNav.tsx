"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { LUXURY_EASE } from "@/lib/animations";

export function FloatingNav() {
  const navItems = [
    { href: "#hero", label: "Invitation" },
    { href: "#countdown", label: "Countdown" },
    { href: "#programme", label: "Programme" },
    ...(weddingConfig.gallery.length > 0
      ? [{ href: "#gallery", label: "Gallery" }]
      : []),
    { href: "#venue", label: "Venue" },
    { href: "#rsvp", label: "R.S.V.P." },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease: LUXURY_EASE }}
      aria-label="Wedding invitation sections"
      className="fixed top-3 left-1/2 z-40 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 sm:top-4"
    >
      <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-gold/75 bg-ivory/90 px-2.5 py-1.5 shadow-[0_10px_28px_-10px_rgba(78,15,17,0.22)] backdrop-blur-md sm:gap-2 sm:px-4">
        <span className="hidden shrink-0 pr-2 font-display text-sm font-bold italic text-maroon sm:inline">
          {weddingConfig.monogram.initials}
        </span>
        <span className="hidden h-3.5 w-px bg-gold/60 sm:inline" aria-hidden="true" />
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-full px-2.5 py-1 font-serif text-[11px] font-medium text-ink/85 transition-colors hover:bg-maroon hover:text-ivory sm:px-3 sm:text-xs"
          >
            {item.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
