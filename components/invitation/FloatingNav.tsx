"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileDown, Check, Loader2 } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { downloadWeddingInvitationPdf } from "@/lib/pdf";
import { LUXURY_EASE } from "@/lib/animations";

export function FloatingNav() {
  const [pdfState, setPdfState] = useState<"idle" | "busy" | "done">("idle");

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

  const handleQuickPdf = async () => {
    if (pdfState === "busy") return;
    setPdfState("busy");
    try {
      await downloadWeddingInvitationPdf();
      setPdfState("done");
      window.setTimeout(() => setPdfState("idle"), 2400);
    } catch {
      setPdfState("idle");
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: LUXURY_EASE }}
      aria-label="Wedding invitation sections"
      className="fixed top-3 left-1/2 z-40 max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:top-4"
    >
      <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-gold/75 bg-ivory/92 px-2 py-1.5 shadow-[0_10px_28px_-10px_rgba(78,15,17,0.22)] backdrop-blur-md sm:gap-1.5 sm:px-3.5">
        <span className="hidden shrink-0 pr-1.5 font-display text-sm font-bold italic text-maroon sm:inline">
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
        <span className="h-3.5 w-px shrink-0 bg-gold/60" aria-hidden="true" />
        <button
          type="button"
          onClick={handleQuickPdf}
          aria-label="Download Invitation PDF"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-maroon px-2.5 py-1 font-serif text-[11px] font-medium text-ivory transition-colors hover:bg-maroon-deep sm:px-3 sm:text-xs"
        >
          {pdfState === "busy" ? (
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          ) : pdfState === "done" ? (
            <Check className="h-3 w-3" aria-hidden="true" />
          ) : (
            <FileDown className="h-3 w-3" aria-hidden="true" />
          )}
          <span>PDF</span>
        </button>
      </div>
    </motion.nav>
  );
}
