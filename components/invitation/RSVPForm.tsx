"use client";

import React, { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  HeartHandshake,
  Phone,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { rsvpSchema, type RsvpFormValues } from "@/lib/validations";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { OrnamentalFrame } from "@/components/common/OrnamentalFrame";
import { SectionDivider } from "@/components/common/SectionDivider";
import { Button } from "@/components/common/Button";
import { LUXURY_EASE } from "@/lib/animations";

interface SavedConfirmation {
  id: string;
  guestName: string;
  attendance: "accept" | "decline";
  attendeesCount: number;
  submittedAt: string;
}

const SESSION_KEY = "sahil_mudra_rsvp_submitted_v1";

function buildWhatsAppRsvpUrl(values: RsvpFormValues): string {
  const primaryNumber = weddingConfig.hosts.phoneNumbers[0];
  const attendanceLine =
    values.attendance === "accept"
      ? `Joyfully Accepting (${values.attendeesCount} ${
          values.attendeesCount === 1 ? "Guest" : "Guests"
        })`
      : "Regretfully Unable to Attend (Sending Warmest Blessings)";

  const lines = [
    `Namaste! R.S.V.P. for ${weddingConfig.couple.groom.name} & ${weddingConfig.couple.bride.name}'s ${weddingConfig.mainCelebration.title}:`,
    `Name: ${values.guestName.trim()}`,
    `Response: ${attendanceLine}`,
    values.phone?.trim() ? `Contact: ${values.phone.trim()}` : null,
    values.message?.trim() ? `Message: ${values.message.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/91${primaryNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function RSVPForm() {
  const [guestNotice, setGuestNotice] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SavedConfirmation | null>(
    null
  );
  const [directContactDraft, setDirectContactDraft] =
    useState<RsvpFormValues | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = sessionStorage.getItem(SESSION_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as SavedConfirmation;
          if (parsed?.id && parsed?.guestName) {
            setConfirmation(parsed);
          }
        }
      } catch {
        // Ignore storage access errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RsvpFormValues>({
    resolver: zodResolver(rsvpSchema) as never,
    defaultValues: {
      guestName: "",
      phone: "",
      attendance: "accept",
      attendeesCount: 2,
      message: "",
      website: "",
    },
  });

  const attendanceValue = useWatch({ control, name: "attendance" });

  const onSubmit = async (values: RsvpFormValues) => {
    setGuestNotice(null);
    setDirectContactDraft(null);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.saved) {
        const savedRecord = data.rsvp as SavedConfirmation;
        setConfirmation(savedRecord);
        try {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(savedRecord));
        } catch {
          // Ignore storage errors
        }
        return;
      }

      // Show polite validation / duplicate / rate-limit guidance to guests
      if (
        (res.status === 400 || res.status === 409 || res.status === 429) &&
        typeof data?.error === "string"
      ) {
        setGuestNotice(data.error);
        return;
      }

      // Never show technical/storage errors to guests — offer direct WhatsApp & phone confirmation
      setDirectContactDraft(values);
    } catch {
      setDirectContactDraft(values);
    }
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP Confirmation"
      className="paper-texture relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <ScrollReveal preset="section">
          <OrnamentalFrame>
            <div className="text-center">
              <p className="font-caps text-xs tracking-[0.28em] text-gold-deep uppercase">
                Kindly Respond
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold italic text-maroon sm:text-5xl">
                R.S.V.P.
              </h2>
              <p className="mx-auto mt-2 max-w-md font-serif text-xs text-muted sm:text-sm">
                Please confirm your gracious presence for{" "}
                {weddingConfig.couple.groom.shortName} &amp;{" "}
                {weddingConfig.couple.bride.shortName}&rsquo;s celebrations.
              </p>
              <SectionDivider className="my-6" />
            </div>

            {confirmation ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: LUXURY_EASE }}
                className="rounded-2xl border border-gold/75 bg-ivory-deep/65 p-6 text-center sm:p-8"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-ivory text-maroon shadow-sm">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold italic text-maroon">
                  {confirmation.attendance === "accept"
                    ? "We Joyfully Await You!"
                    : "Thank You for Your Blessings"}
                </h3>
                <p className="mt-2 font-serif text-sm text-ink/90">
                  Recorded for{" "}
                  <span className="font-semibold text-maroon">
                    {confirmation.guestName}
                  </span>
                  {confirmation.attendance === "accept"
                    ? ` (${confirmation.attendeesCount} ${
                        confirmation.attendeesCount === 1 ? "guest" : "guests"
                      })`
                    : " (Unable to attend in person)"}
                  .
                </p>
                <p className="mt-3 font-serif text-xs text-muted">
                  Reference ID:{" "}
                  <span className="font-mono">{confirmation.id.slice(0, 8)}</span>
                </p>
              </motion.div>
            ) : directContactDraft ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                className="rounded-2xl border border-gold/75 bg-ivory-deep/65 p-6 text-center sm:p-8"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-ivory text-maroon shadow-sm">
                  <HeartHandshake className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold italic text-maroon">
                  Share Your RSVP With the Family
                </h3>
                <p className="mx-auto mt-2 max-w-md font-serif text-xs leading-relaxed text-ink/90 sm:text-sm">
                  Thank you,{" "}
                  <span className="font-semibold text-maroon">
                    {directContactDraft.guestName}
                  </span>
                  ! Tap below to send your response directly to{" "}
                  {weddingConfig.hosts.primaryHost} &amp; the Godwal Family.
                </p>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppRsvpUrl(directContactDraft)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 font-serif text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-maroon-deep sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={`tel:+91${weddingConfig.hosts.phoneNumbers[0]}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon/40 bg-ivory px-6 py-3 font-serif text-sm font-medium text-maroon transition-colors hover:border-maroon hover:bg-ivory-deep sm:w-auto"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {weddingConfig.hosts.phoneNumbers[0]}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setDirectContactDraft(null)}
                  className="mt-5 inline-flex items-center gap-1.5 font-serif text-xs text-muted transition-colors hover:text-maroon"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Details</span>
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="rsvp-website">Website</label>
                  <input
                    id="rsvp-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="guestName"
                    className="block font-serif text-xs font-semibold tracking-wide text-maroon sm:text-sm"
                  >
                    Guest / Family Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name or family name"
                    {...register("guestName")}
                    className="mt-1.5 w-full rounded-xl border border-gold/80 bg-ivory px-4 py-3 font-serif text-sm text-ink transition-colors placeholder:text-muted/55 focus:border-maroon focus:outline-none"
                  />
                  {errors.guestName && (
                    <p role="alert" className="mt-1 font-serif text-xs text-maroon">
                      {errors.guestName.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-serif text-xs font-semibold tracking-wide text-maroon sm:text-sm"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      {...register("phone")}
                      className="mt-1.5 w-full rounded-xl border border-gold/80 bg-ivory px-4 py-3 font-serif text-sm text-ink transition-colors placeholder:text-muted/55 focus:border-maroon focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 font-serif text-xs text-maroon">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="attendeesCount"
                      className="block font-serif text-xs font-semibold tracking-wide text-maroon sm:text-sm"
                    >
                      Number of Attendees <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="attendeesCount"
                      type="number"
                      min={1}
                      max={15}
                      disabled={attendanceValue === "decline"}
                      {...register("attendeesCount")}
                      className="mt-1.5 w-full rounded-xl border border-gold/80 bg-ivory px-4 py-3 font-serif text-sm text-ink transition-colors focus:border-maroon focus:outline-none disabled:opacity-50"
                    />
                    {errors.attendeesCount && (
                      <p role="alert" className="mt-1 font-serif text-xs text-maroon">
                        {errors.attendeesCount.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Attendance Radio Options */}
                <fieldset>
                  <legend className="block font-serif text-xs font-semibold tracking-wide text-maroon sm:text-sm">
                    Will You Be Joining Us? <span aria-hidden="true">*</span>
                  </legend>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 font-serif text-sm transition-all ${
                        attendanceValue === "accept"
                          ? "border-maroon bg-maroon/8 text-maroon shadow-xs"
                          : "border-gold/70 bg-ivory text-ink/85 hover:border-maroon/50"
                      }`}
                    >
                      <input
                        type="radio"
                        value="accept"
                        {...register("attendance")}
                        className="accent-maroon"
                      />
                      <span>Joyfully Accepts</span>
                    </label>

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 font-serif text-sm transition-all ${
                        attendanceValue === "decline"
                          ? "border-maroon bg-maroon/8 text-maroon shadow-xs"
                          : "border-gold/70 bg-ivory text-ink/85 hover:border-maroon/50"
                      }`}
                    >
                      <input
                        type="radio"
                        value="decline"
                        {...register("attendance")}
                        className="accent-maroon"
                      />
                      <span>Regretfully Declines</span>
                    </label>
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-serif text-xs font-semibold tracking-wide text-maroon sm:text-sm"
                  >
                    Blessings or Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Share your warm wishes for Sahil & Mudra..."
                    {...register("message")}
                    className="mt-1.5 w-full rounded-xl border border-gold/80 bg-ivory px-4 py-3 font-serif text-sm text-ink transition-colors placeholder:text-muted/55 focus:border-maroon focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 font-serif text-xs text-maroon">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {guestNotice && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-maroon/40 bg-maroon/8 p-3.5 font-serif text-xs text-maroon sm:text-sm"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{guestNotice}</span>
                  </div>
                )}

                <div className="pt-2 text-center">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto sm:min-w-[240px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Confirming...</span>
                      </>
                    ) : (
                      <>
                        <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                        <span>Confirm Attendance</span>
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}

            {/* Direct Phone RSVP fallback */}
            <div className="mt-7 border-t border-gold/40 pt-5 text-center font-serif text-xs text-muted">
              <p className="inline-flex flex-wrap items-center justify-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                <span>
                  Or RSVP directly with Godwal Family:{" "}
                  {weddingConfig.hosts.phoneNumbers.join(" • ")}
                </span>
              </p>
            </div>
          </OrnamentalFrame>
        </ScrollReveal>
      </div>
    </section>
  );
}
