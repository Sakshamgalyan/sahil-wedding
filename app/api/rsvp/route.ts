import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { rsvpSchema } from "@/lib/validations";

interface StoredRsvpRecord {
  id: string;
  guestName: string;
  normalizedKey: string;
  phone: string;
  attendance: "accept" | "decline";
  attendeesCount: number;
  message: string;
  submittedAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "rsvps.json");

// Simple in-memory rate limit per IP (10 submissions per 15 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function normalizeGuestKey(guestName: string, phone?: string): string {
  const cleanName = guestName.trim().toLowerCase().replace(/\s+/g, " ");
  const cleanPhone = (phone ?? "").replace(/\D/g, "");
  return cleanPhone ? `${cleanName}::${cleanPhone}` : cleanName;
}

async function readLocalRsvps(): Promise<StoredRsvpRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredRsvpRecord[]) : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeLocalRsvps(records: StoredRsvpRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}

/**
 * POST /api/rsvp
 * Validates guest RSVP, prevents spam/duplicates, and persists either to
 * `process.env.RSVP_WEBHOOK_URL` (if configured) or `.data/rsvps.json`.
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Too many RSVP attempts from this network. Please wait a few minutes or contact the family by phone.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid form input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { guestName, phone, attendance, attendeesCount, message, website } =
    parsed.data;

  // Honeypot check
  if (website && website.length > 0) {
    return NextResponse.json(
      { error: "Submission rejected." },
      { status: 400 }
    );
  }

  const normalizedKey = normalizeGuestKey(guestName, phone);
  const record: StoredRsvpRecord = {
    id: crypto.randomUUID(),
    guestName: guestName.trim(),
    normalizedKey,
    phone: phone?.trim() ?? "",
    attendance,
    attendeesCount: attendance === "decline" ? 0 : attendeesCount,
    message: message?.trim() ?? "",
    submittedAt: new Date().toISOString(),
  };

  // Option A: Configured external webhook / database endpoint
  const webhookUrl = process.env.RSVP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.RSVP_WEBHOOK_SECRET) {
        headers.Authorization = `Bearer ${process.env.RSVP_WEBHOOK_SECRET}`;
      }
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(record),
      });

      if (upstream.status === 409) {
        return NextResponse.json(
          { error: "An RSVP under this name has already been recorded." },
          { status: 409 }
        );
      }

      if (!upstream.ok) {
        return NextResponse.json(
          {
            error:
              "Unable to save your RSVP to the configured backend at the moment. Please try again or call the family directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          saved: true,
          storage: "webhook",
          rsvp: {
            id: record.id,
            guestName: record.guestName,
            attendance: record.attendance,
            attendeesCount: record.attendeesCount,
            submittedAt: record.submittedAt,
          },
        },
        { status: 201 }
      );
    } catch {
      return NextResponse.json(
        {
          error:
            "RSVP storage backend is temporarily unreachable. Please contact the family by phone.",
        },
        { status: 503 }
      );
    }
  }

  // Option B: Local Node.js JSON file persistence (.data/rsvps.json)
  try {
    const existing = await readLocalRsvps();
    const isDuplicate = existing.some(
      (item) => item.normalizedKey === normalizedKey
    );

    if (isDuplicate) {
      return NextResponse.json(
        {
          error:
            "An RSVP with this name has already been received. Please call the family if you need to update your guest count.",
        },
        { status: 409 }
      );
    }

    existing.push(record);
    await writeLocalRsvps(existing);

    return NextResponse.json(
      {
        saved: true,
        storage: "local-file",
        rsvp: {
          id: record.id,
          guestName: record.guestName,
          attendance: record.attendance,
          attendeesCount: record.attendeesCount,
          submittedAt: record.submittedAt,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Persistent RSVP storage is not configured in this deployment environment (set RSVP_WEBHOOK_URL or run on a writable server). Please RSVP via the family phone numbers listed below.",
      },
      { status: 503 }
    );
  }
}
