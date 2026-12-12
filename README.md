# Sahil Godwal Weds Mudra — Digital Wedding Invitation

A luxury, animated Indian wedding invitation built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **React Hook Form + Zod**, and **date-fns**, faithfully modeled after the printed wedding invitation card.

## Customizing Wedding Content

All names, dates, ceremonies, venues, contacts, gallery frames, and audio preferences are centralized in [`config/wedding.ts`](./config/wedding.ts):

- **Gallery Photographs**: Place real couple photographs in `public/images/gallery/` and add entries to `weddingConfig.gallery` in [`config/wedding.ts`](./config/wedding.ts). When `gallery` is empty, the gallery section stays hidden so no mock placeholders appear.
- **Background Music**: Place a licensed or family-provided `.mp3` track at `public/music/wedding-theme.mp3` and set `weddingConfig.music.customAudioPath = "/music/wedding-theme.mp3"`. Music attempts to start automatically on load and begins smoothly on the guest's first interaction (such as opening the envelope) unless muted.
- **Optional Travel Notes**: Populate `weddingConfig.optionalTravelNotes` (`nearbyHotels`, `parkingInfo`, `travelInstructions`) only if desired; empty fields stay hidden.

## RSVP Backend & Persistence

The RSVP form submits to `POST /api/rsvp` (`app/api/rsvp/route.ts`), which includes:
- **Zod validation** (`lib/validations.ts`)
- **Honeypot spam protection** & **per-IP rate limiting**
- **Duplicate guest submission checks**
- **Persistence**:
  1. If `RSVP_WEBHOOK_URL` (and optional `RSVP_WEBHOOK_SECRET`) is configured in `.env.local`, submissions are forwarded via authenticated `POST` to your database/webhook service.
  2. Otherwise, in Node.js server environments with a writable filesystem, submissions are persisted to `.data/rsvps.json`.
  3. On read-only serverless deployments without `RSVP_WEBHOOK_URL`, the endpoint returns `503` with clear instructions instead of faking a confirmation.

## Verification & Running Locally

```bash
npm install
npm run dev
```

To type-check, lint, and build for production:

```bash
npx tsc --noEmit
npm run lint
npm run build
```
