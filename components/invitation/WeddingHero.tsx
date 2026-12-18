"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin, Calendar } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import {
  GaneshaEmblem,
  MandalaBackdrop,
  NamasteBadge,
  SwastikaMotif,
} from "@/components/common/Motifs";
import { OrnamentalFrame } from "@/components/common/OrnamentalFrame";
import { SectionDivider } from "@/components/common/SectionDivider";
import { DownloadPdfButton } from "@/components/common/DownloadPdfButton";
import { FloatingPetals } from "@/components/animations/FloatingPetals";
import { GoldParticles } from "@/components/animations/GoldParticles";
import { LUXURY_EASE } from "@/lib/animations";

interface WeddingHeroProps {
  isRevealed: boolean;
}

export function WeddingHero({ isRevealed }: WeddingHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const mandalaY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const animateState = isRevealed ? "visible" : "hidden";

  const cardReveal = {
    hidden: { opacity: 0, scale: 0.96, y: 18 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.85, ease: LUXURY_EASE },
    },
  };

  const staggerParent = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  const staggerChild = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: LUXURY_EASE },
    },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Wedding Announcement"
      className="paper-texture relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-12 sm:px-6 sm:pt-24 sm:pb-16"
    >
      {/* Subtle soft golden ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(223,192,124,0.22)_0%,_transparent_68%)] sm:h-[780px] sm:w-[780px]"
      />

      {/* Subtle rotating sacred mandala backdrop with gentle scroll parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: mandalaY }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: 360, scale: [1, 1.03, 1] }
          }
          transition={{
            rotate: { duration: 110, repeat: Infinity, ease: "linear" },
            scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <MandalaBackdrop className="h-[460px] w-[460px] sm:h-[680px] sm:w-[680px]" />
        </motion.div>
      </motion.div>

      <FloatingPetals />
      <GoldParticles className="opacity-55" />

      <motion.div
        variants={cardReveal}
        initial="hidden"
        animate={animateState}
        className="relative z-10 w-full max-w-3xl"
      >
        <OrnamentalFrame innerClassName="text-center">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            animate={animateState}
            className="flex flex-col items-center"
          >
            {/* Top Spiritual Invocations (Page 3) */}
            <motion.div
              variants={staggerChild}
              className="flex w-full items-start justify-between gap-2 px-1 sm:px-4"
            >
              <div className="flex flex-col items-center gap-1">
                <span className="font-devanagari text-xs font-semibold text-maroon sm:text-sm">
                  {weddingConfig.invocations.radhaSoami}
                </span>
                <NamasteBadge className="h-6 w-8 sm:h-7 sm:w-9" />
              </div>

              <div className="flex flex-col items-center">
                <span className="font-devanagari text-xs font-bold text-maroon sm:text-sm">
                  {weddingConfig.invocations.ganeshMantra}
                </span>
                <div className="mt-1.5 flex items-center gap-2 text-maroon">
                  <SwastikaMotif className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <p className="font-devanagari text-[11px] leading-snug text-ink/90 sm:text-xs">
                    {weddingConfig.invocations.ganeshShlokaLine1}
                    <br className="hidden sm:inline" />{" "}
                    {weddingConfig.invocations.ganeshShlokaLine2}
                  </p>
                  <SwastikaMotif className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                </div>
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="font-devanagari text-xs font-semibold text-maroon sm:text-sm">
                  {weddingConfig.invocations.radhaSoami}
                </span>
                <NamasteBadge className="h-6 w-8 sm:h-7 sm:w-9" />
              </div>
            </motion.div>

            {/* Ganesha Centerpiece Illustration (Page 1) */}
            <motion.div
              variants={staggerChild}
              animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mt-5 mb-2"
            >
              <GaneshaEmblem className="h-40 w-36 sm:h-48 sm:w-44" />
            </motion.div>

            {/* Together With Their Families & Host Blessing */}
            <motion.p
              variants={staggerChild}
              className="font-caps text-[11px] tracking-[0.28em] text-gold-deep uppercase sm:text-xs"
            >
              {weddingConfig.invitationMessage.leadLine}
            </motion.p>

            <motion.p
              variants={staggerChild}
              className="mt-2 font-serif text-xs italic text-muted sm:text-sm"
            >
              {weddingConfig.invocations.divineBlessing}
            </motion.p>

            <motion.p
              variants={staggerChild}
              className="mt-1 font-serif text-sm font-semibold text-maroon sm:text-base"
            >
              {weddingConfig.hosts.grandparents}
            </motion.p>

            <motion.p
              variants={staggerChild}
              className="mt-1 max-w-lg font-serif text-xs text-ink/85 sm:text-sm"
            >
              Cordially invite you to grace the auspicious occasion of the{" "}
              <span className="font-semibold text-maroon">
                {weddingConfig.mainCelebration.title}
              </span>
            </motion.p>

            {/* Couple Names — Dominant Visual Hierarchy */}
            <motion.div variants={staggerChild} className="mt-6 w-full">
              <h1 className="font-display text-5xl font-bold italic tracking-tight text-maroon sm:text-6xl md:text-7xl">
                {weddingConfig.couple.groom.name}
              </h1>
              <p className="mt-1.5 font-serif text-xs font-medium text-ink/85 sm:text-sm">
                {weddingConfig.couple.groom.parents}
              </p>

              <div className="my-4 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-gold/80 sm:w-16" />
                <span className="font-display text-xl italic text-gold-deep sm:text-2xl">
                  &amp;
                </span>
                <span className="h-px w-12 bg-gold/80 sm:w-16" />
              </div>

              <h2 className="font-display text-5xl font-bold italic tracking-tight text-maroon sm:text-6xl md:text-7xl">
                {weddingConfig.couple.bride.name}
              </h2>
              <p className="mt-1.5 font-serif text-xs font-medium text-ink/85 sm:text-sm">
                {weddingConfig.couple.bride.parents} &bull;{" "}
                {weddingConfig.couple.bride.residence}
              </p>
            </motion.div>

            <motion.div variants={staggerChild} className="my-6 w-full">
              <SectionDivider />
            </motion.div>

            {/* Date & Location Badges */}
            <motion.div
              variants={staggerChild}
              className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-ivory-deep/75 px-4 py-2 text-xs font-medium text-maroon sm:text-sm">
                <Calendar className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                <span>
                  {weddingConfig.mainCelebration.dateDisplay} &bull;{" "}
                  {weddingConfig.mainCelebration.dinnerTimeDisplay}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-ivory-deep/75 px-4 py-2 text-xs font-medium text-maroon sm:text-sm">
                <MapPin className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                <span>
                  {weddingConfig.mainCelebration.venue.name},{" "}
                  {weddingConfig.mainCelebration.venue.city}
                </span>
              </div>
            </motion.div>

            {/* Hero Primary Actions: Download Invitation PDF & Explore */}
            <motion.div
              variants={staggerChild}
              className="mt-6 flex flex-wrap items-center justify-center gap-3"
            >
              <DownloadPdfButton variant="primary" />
              <a
                href="#programme"
                className="inline-flex items-center justify-center rounded-full border border-maroon/35 bg-ivory px-5 py-2.5 font-serif text-xs font-medium tracking-wide text-maroon transition-colors hover:border-maroon hover:bg-ivory-deep sm:text-sm"
              >
                View Full Programme
              </a>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.a
              href="#countdown"
              variants={staggerChild}
              aria-label="Scroll to countdown and wedding programme"
              className="mt-7 inline-flex flex-col items-center gap-1 font-caps text-[10px] tracking-[0.26em] text-gold-deep uppercase transition-colors hover:text-maroon"
            >
              <span>Scroll to Explore</span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </motion.a>
          </motion.div>
        </OrnamentalFrame>
      </motion.div>
    </section>
  );
}
