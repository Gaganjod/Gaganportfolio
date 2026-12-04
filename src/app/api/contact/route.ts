import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name cannot exceed 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email cannot exceed 160 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a message of at least 10 characters.")
    .max(3000, "Message cannot exceed 3000 characters."),
  website: z.string().max(200).optional(),
});

const rateMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const recent = (rateMap.get(clientKey) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateMap.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  rateMap.set(clientKey, recent);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local-client";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many messages sent in a short time. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted form fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        id: `msg_${Date.now()}`,
        timestamp: new Date().toISOString(),
      });
    }

    const submission = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
      receivedAt: new Date().toISOString(),
    };

    const resendKey = process.env.RESEND_API_KEY;
    let deliveryChannel = "recorded";

    if (resendKey) {
      const emailResp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: ["gaganchaudhary.s2005@gmail.com"],
          reply_to: submission.email,
          subject: `Portfolio Inquiry from ${submission.name}`,
          text: `Name: ${submission.name}\nEmail: ${submission.email}\n\nMessage:\n${submission.message}`,
        }),
      });

      if (!emailResp.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Unable to dispatch message right now. Please email gaganchaudhary.s2005@gmail.com directly.",
          },
          { status: 502 }
        );
      }
      deliveryChannel = "email";
    }

    try {
      const logPath = path.join(os.tmpdir(), "gagan-portfolio-inquiries.jsonl");
      await fs.appendFile(logPath, `${JSON.stringify(submission)}\n`, "utf8");
    } catch {
      // Ignore read-only environments
    }

    return NextResponse.json(
      {
        ok: true,
        id: submission.id,
        timestamp: submission.receivedAt,
        channel: deliveryChannel,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
