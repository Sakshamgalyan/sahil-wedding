"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { OrnamentalFrame } from "@/components/common/OrnamentalFrame";
import { SectionDivider } from "@/components/common/SectionDivider";
import { SwastikaMotif } from "@/components/common/Motifs";

export function InvitationMessage() {
  return (
    <section
      id="invitation-message"
      aria-label="Formal Wedding Invitation"
      className="paper-texture relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <ScrollReveal preset="section">
          <OrnamentalFrame innerClassName="text-center">
            <div className="flex items-center justify-center gap-2 text-maroon">
              <SwastikaMotif className="h-4 w-4" />
              <span className="font-caps text-[11px] tracking-[0.28em] text-gold-deep uppercase">
                Cordial Invitation
              </span>
              <SwastikaMotif className="h-4 w-4" />
            </div>

            <h2 className="mt-3 font-display text-3xl font-semibold italic text-maroon sm:text-5xl">
              {weddingConfig.invitationMessage.heading}
            </h2>

            <SectionDivider className="my-6" />

            <blockquote className="mx-auto max-w-2xl space-y-5 font-serif text-sm leading-relaxed text-ink/90 sm:text-base sm:leading-loose">
              {weddingConfig.invitationMessage.formalParagraphs.map(
                (paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                )
              )}
            </blockquote>

            {/* Family & Little Twinkle Stars (Page 3 & Page 5) */}
            <div className="mt-8 grid gap-6 border-t border-gold/45 pt-7 text-left sm:grid-cols-2 sm:gap-8">
              <div className="rounded-2xl border border-gold/50 bg-ivory-deep/55 p-5">
                <p className="font-caps text-[10px] tracking-[0.24em] text-gold-deep uppercase">
                  R.S.V.P.
                </p>
                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 font-serif text-xs text-ink sm:text-sm">
                  <ul className="space-y-1">
                    {weddingConfig.hosts.rsvpElders.map((person) => (
                      <li key={person}>{person}</li>
                    ))}
                  </ul>
                  <ul className="space-y-1">
                    {weddingConfig.hosts.rsvpYounger.map((person) => (
                      <li key={person}>{person}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-gold/50 bg-ivory-deep/55 p-5">
                <div>
                  <p className="font-caps text-[10px] tracking-[0.24em] text-gold-deep uppercase">
                    With Best Compliments From
                  </p>
                  <p className="mt-2 font-serif text-xs font-medium text-maroon sm:text-sm">
                    {weddingConfig.hosts.complimentsFrom}
                  </p>
                  <p className="mt-1 font-serif text-xs text-muted">
                    A Cordial Invitation From: {weddingConfig.hosts.primaryHost}
                  </p>
                </div>

                <div className="mt-4 border-t border-gold/40 pt-3">
                  <p className="inline-flex items-center gap-1.5 font-serif text-xs text-gold-deep">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{weddingConfig.hosts.littleStarsLabel}</span>
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold italic text-maroon">
                    {weddingConfig.hosts.littleStars.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </OrnamentalFrame>
        </ScrollReveal>
      </div>
    </section>
  );
}
