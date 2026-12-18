"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Users, Home, Phone } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { OrnamentalFrame } from "@/components/common/OrnamentalFrame";
import { SectionDivider } from "@/components/common/SectionDivider";
import { SwastikaMotif } from "@/components/common/Motifs";
import { LUXURY_EASE, viewportOnce } from "@/lib/animations";

export function InvitationMessage() {
  return (
    <section
      id="invitation-message"
      aria-label="Formal Wedding Invitation and Family Details"
      className="paper-texture relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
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

            <blockquote className="mx-auto max-w-2xl space-y-4 font-serif text-sm leading-relaxed text-ink/90 sm:text-base sm:leading-loose">
              {weddingConfig.invitationMessage.formalParagraphs.map(
                (paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                )
              )}
            </blockquote>

            {/* Two Families United Cards */}
            <div className="mt-9 grid gap-5 text-left sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="rounded-2xl border border-gold/65 bg-ivory-deep/55 p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-gold-deep">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  <p className="font-caps text-[10px] tracking-[0.24em] uppercase">
                    Groom&rsquo;s Family &bull; Bahadurgarh (HR.)
                  </p>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold italic text-maroon">
                  {weddingConfig.couple.groom.name}
                </h3>
                <ul className="mt-2.5 space-y-1.5 font-serif text-xs text-ink/90 sm:text-sm">
                  <li>
                    <span className="font-semibold text-maroon">Parents:</span>{" "}
                    Smt. Sunita &amp; Sh. Ashok Kumar
                  </li>
                  <li>
                    <span className="font-semibold text-maroon">Grandparents:</span>{" "}
                    {weddingConfig.hosts.grandparents}
                  </li>
                  <li className="text-muted">{weddingConfig.hosts.address}</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
                className="rounded-2xl border border-gold/65 bg-ivory-deep/55 p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-gold-deep">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <p className="font-caps text-[10px] tracking-[0.24em] uppercase">
                    Bride&rsquo;s Family &bull; Ahmedabad
                  </p>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold italic text-maroon">
                  {weddingConfig.couple.bride.name}
                </h3>
                <ul className="mt-2.5 space-y-1.5 font-serif text-xs text-ink/90 sm:text-sm">
                  <li>
                    <span className="font-semibold text-maroon">Parents:</span>{" "}
                    Smt. Kamini &amp; Sh. Hitesh
                  </li>
                  <li>
                    <span className="font-semibold text-maroon">Residence:</span>{" "}
                    {weddingConfig.couple.bride.residence}
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* R.S.V.P. Family Elders, Compliments & Little Twinkle Stars */}
            <div className="mt-6 grid gap-5 border-t border-gold/45 pt-7 text-left sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/50 bg-ivory-deep/45 p-5">
                <p className="font-caps text-[10px] tracking-[0.24em] text-gold-deep uppercase">
                  R.S.V.P. &amp; Family Hosts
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

              <div className="flex flex-col justify-between rounded-2xl border border-gold/50 bg-ivory-deep/45 p-5">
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

            {/* Direct Family Phone Numbers */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-gold/35 pt-5">
              <span className="inline-flex items-center gap-1.5 font-caps text-[10px] tracking-[0.22em] text-gold-deep uppercase">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Family Contacts:</span>
              </span>
              {weddingConfig.hosts.phoneNumbers.map((num) => (
                <a
                  key={num}
                  href={`tel:+91${num}`}
                  className="rounded-full border border-gold/65 bg-ivory px-3 py-1 font-serif text-xs text-maroon transition-colors hover:bg-maroon hover:text-ivory"
                >
                  {num}
                </a>
              ))}
            </div>
          </OrnamentalFrame>
        </ScrollReveal>
      </div>
    </section>
  );
}
