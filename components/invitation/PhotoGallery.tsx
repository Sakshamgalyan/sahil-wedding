"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { weddingConfig, type GalleryItem } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionDivider } from "@/components/common/SectionDivider";
import { LUXURY_EASE, viewportOnce } from "@/lib/animations";

const aspectHeightClasses: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function PhotoGallery() {
  const items = weddingConfig.gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  // Do not render mock placeholder frames if no real photographs are configured
  if (items.length === 0) {
    return null;
  }

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      aria-label="Wedding Photo Gallery"
      className="paper-texture relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal preset="fadeUp" className="text-center">
          <p className="font-caps text-xs tracking-[0.28em] text-gold-deep uppercase">
            Cherished Memories
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold italic text-maroon sm:text-5xl">
            Moments &amp; Portraits
          </h2>
          <SectionDivider className="my-7" />
        </ScrollReveal>

        {/* Masonry Columns Layout */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: LUXURY_EASE }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open ${item.label} in lightbox`}
                className="group relative block w-full overflow-hidden rounded-[22px] border border-maroon/30 bg-ivory p-2 text-left shadow-[0_14px_34px_-16px_rgba(78,15,17,0.2)] transition-all duration-300 hover:border-maroon/60"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[15px] border border-gold/75 ${aspectHeightClasses[item.aspect]}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-ivory/95 px-3 py-1 font-serif text-[11px] font-medium text-maroon opacity-90 shadow-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.label} preview`}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[24px] border-2 border-gold bg-ivory p-3 shadow-2xl sm:p-4"
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close gallery lightbox"
                className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-ivory/95 text-maroon shadow-md transition-colors hover:bg-maroon hover:text-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-gold/75 bg-ivory-deep">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                <div>
                  <h3 className="font-display text-2xl font-semibold italic text-maroon">
                    {activeItem.label}
                  </h3>
                  <p className="font-serif text-xs text-muted sm:text-sm">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous gallery item"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/30 bg-ivory text-maroon transition-colors hover:bg-maroon hover:text-ivory"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="px-2 font-serif text-xs text-muted">
                    {selectedIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next gallery item"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/30 bg-ivory text-maroon transition-colors hover:bg-maroon hover:text-ivory"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
