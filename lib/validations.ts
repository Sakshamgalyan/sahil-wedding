import { z } from "zod";

export const rsvpSchema = z.object({
  guestName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,18}$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  attendance: z.enum(["accept", "decline"], {
    message: "Please select whether you will attend.",
  }),
  attendeesCount: z.coerce
    .number()
    .int()
    .min(1, "At least 1 attendee is required.")
    .max(15, "For groups larger than 15, please contact the family directly."),
  message: z
    .string()
    .trim()
    .max(500, "Blessing or message must be under 500 characters.")
    .optional()
    .or(z.literal("")),
  /** Honeypot spam-protection field; must remain empty */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type RsvpFormValues = z.infer<typeof rsvpSchema>;
