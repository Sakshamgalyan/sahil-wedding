"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { calculateCountdown, type CountdownState } from "@/lib/date";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionDivider } from "@/components/common/SectionDivider";
import { LUXURY_EASE } from "@/lib/animations";

interface TimeUnitBoxProps {
  value: number | null;
  label: string;
}

function TimeUnitBox({ value, label }: TimeUnitBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const formatted = value === null ? "--" : String(value).padStart(2, "0");

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-gold/80 bg-ivory px-3 py-5 shadow-[0_12px_30px_-14px_rgba(78,15,17,0.18)] sm:px-5 sm:py-7">
      <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-maroon/15" />
      <div className="relative h-11 overflow-hidden sm:h-14">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { y: 14, opacity: 0 }
            }
            animate={{ y: 0, opacity: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { y: -14, opacity: 0 }
            }
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="block font-display text-4xl font-bold tabular-nums text-maroon sm:text-5xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-caps text-[10px] tracking-[0.24em] text-gold-deep uppercase sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function WeddingCountdown() {
  // Null on initial SSR render to prevent server/client hydration mismatch
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    const update = () => {
      setCountdown(
        calculateCountdown(
          weddingConfig.mainCelebration.targetDateIso,
          weddingConfig.mainCelebration.celebrationEndIso
        )
      );
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="countdown"
      aria-label="Countdown to the Reception Ceremony"
      className="relative bg-ivory-deep/55 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <ScrollReveal preset="fadeUp">
          <p className="font-caps text-xs tracking-[0.28em] text-gold-deep uppercase">
            Counting Every Auspicious Moment
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold italic text-maroon sm:text-5xl">
            {weddingConfig.mainCelebration.title}
          </h2>
          <p className="mt-2 font-serif text-sm text-muted sm:text-base">
            {weddingConfig.mainCelebration.dateDisplay} &bull;{" "}
            {weddingConfig.mainCelebration.dinnerTimeDisplay} (IST)
          </p>
          <SectionDivider className="my-6" />
        </ScrollReveal>

        {countdown?.status === "today" ? (
          <ScrollReveal preset="scale">
            <div className="mx-auto mt-6 max-w-xl rounded-3xl border-2 border-maroon bg-ivory px-6 py-10 royal-card-shadow">
              <p className="font-display text-3xl font-bold italic text-maroon sm:text-4xl">
                Today We Celebrate!
              </p>
              <p className="mt-3 font-serif text-sm text-ink/85 sm:text-base">
                The auspicious evening of {weddingConfig.couple.groom.name} &amp;{" "}
                {weddingConfig.couple.bride.name}&rsquo;s{" "}
                {weddingConfig.mainCelebration.title} has arrived. We warmly
                await your presence at{" "}
                {weddingConfig.mainCelebration.venue.name}.
              </p>
            </div>
          </ScrollReveal>
        ) : countdown?.status === "celebrated" ? (
          <ScrollReveal preset="scale">
            <div className="mx-auto mt-6 max-w-xl rounded-3xl border-2 border-gold bg-ivory px-6 py-10 royal-card-shadow">
              <p className="font-display text-3xl font-bold italic text-maroon sm:text-4xl">
                Forever Begins
              </p>
              <p className="mt-3 font-serif text-sm text-ink/85 sm:text-base">
                Thank you for showering your love and blessings upon{" "}
                {weddingConfig.couple.groom.name} &amp;{" "}
                {weddingConfig.couple.bride.name}.
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal preset="fadeUp" delay={0.1}>
            <div
              className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5"
              role="timer"
              aria-live="off"
            >
              <TimeUnitBox value={countdown ? countdown.days : null} label="Days" />
              <TimeUnitBox value={countdown ? countdown.hours : null} label="Hours" />
              <TimeUnitBox
                value={countdown ? countdown.minutes : null}
                label="Minutes"
              />
              <TimeUnitBox
                value={countdown ? countdown.seconds : null}
                label="Seconds"
              />
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
