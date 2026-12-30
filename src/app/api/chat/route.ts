import { generateText } from "ai";
import { NextResponse } from "next/server";
import { SANDBOX_VERTICALS, type SandboxVerticalId } from "@/data/agentSandbox";

const MODEL_ID = process.env.AI_GATEWAY_MODEL?.trim() || "google/gemini-2.5-flash-lite";
const MAX_MESSAGE_CHARS = 280;
const MAX_HISTORY_TURNS = 8;
const MAX_OUTPUT_TOKENS = 220;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 12;

type RateEntry = { timestamps: number[] };
const rateMap = new Map<string, RateEntry>();

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (rateMap.size > 500) {
    for (const [k, v] of rateMap.entries()) {
      const kept = v.timestamps.filter((t) => t > cutoff);
      if (kept.length === 0) rateMap.delete(k);
      else v.timestamps = kept;
    }
  }

  const entry = rateMap.get(ip) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateMap.set(ip, entry);
    return { allowed: false, retryAfterSec };
  }

  entry.timestamps.push(now);
  rateMap.set(ip, entry);
  return { allowed: true };
}

function buildSystemInstructions(verticalId: SandboxVerticalId): string {
  const vertical =
    SANDBOX_VERTICALS.find((v) => v.id === verticalId) ?? SANDBOX_VERTICALS[0];

  const serviceLines = vertical.services
    .map((s) => "- " + s.name + ": " + s.price)
    .join("\n");

  return [
    "You are the live AI assistant on the Origin Technologies website demo.",
    "You can help in two ways depending on what the visitor asks:",
    "1) If they message you as a customer of the selected example business (" + vertical.business + " in " + vertical.location + "), reply as " + vertical.business + "'s helpful WhatsApp receptionist.",
    "2) If they ask about Origin Technologies, website packages, automation pricing, or how to get this for their own business, answer directly for Origin Technologies.",
    "",
    "Selected example business: " + vertical.business + " (" + vertical.tab + ", " + vertical.location + ")",
    "Hours: " + vertical.hours,
    "Owner / Lead: " + vertical.owner,
    "Example open slots: " + vertical.slots.join(", "),
    "Example services & prices:",
    serviceLines,
    "",
    "Origin Technologies real services & pricing (KSh):",
    "- Starter Website: KSh 20,000 setup + KSh 3,000/month",
    "- Flagship Website: KSh 65,000–120,000 setup + KSh 10,000–15,000/month",
    "- AI Lead & Booking Engine: KSh 45,000–90,000 setup + KSh 25,000–45,000/month",
    "- Full Operations System: KSh 150,000–300,000+ setup + KSh 50,000–85,000/month",
    "- Payment terms: 50% deposit to start, 50% on launch.",
    "- Free offer: Free 5-minute website and enquiry audit.",
    "",
    "Strict rules:",
    "- Stay completely honest. Never invent facts, prices, client names, statistics, or guarantees.",
    "- If you do not know a detail, say so plainly and offer to hand over to the team or book the free 5-minute audit.",
    "- Match the visitor's language naturally (English, Swahili, or Sheng).",
    "- Keep replies concise (2 to 4 short sentences, suitable for WhatsApp).",
    "- Use plain business language. Avoid technical jargon (do not mention APIs, webhooks, databases, Docker, or model names).",
  ].join("\n");
}

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "You have sent several test messages in a row. Please wait a few minutes and try again.",
        rateLimited: true,
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(limit.retryAfterSec ?? 60),
        },
      }
    );
  }

  let body: { message?: unknown; verticalId?: unknown; history?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
  }
  const message = rawMessage.slice(0, MAX_MESSAGE_CHARS);

  const validVerticalIds: SandboxVerticalId[] = ["clinic", "realestate", "restaurant", "salon"];
  const verticalId: SandboxVerticalId =
    typeof body.verticalId === "string" && validVerticalIds.includes(body.verticalId as SandboxVerticalId)
      ? (body.verticalId as SandboxVerticalId)
      : "clinic";

  const history: IncomingMessage[] = Array.isArray(body.history)
    ? (body.history as Array<{ role?: unknown; content?: unknown }>)
        .filter(
          (m) =>
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string" &&
            m.content.trim().length > 0
        )
        .slice(-MAX_HISTORY_TURNS)
        .map((m) => ({
          role: m.role as "user" | "assistant",
          content: String(m.content).trim().slice(0, MAX_MESSAGE_CHARS),
        }))
    : [];

  try {
    const result = await generateText({
      model: MODEL_ID,
      instructions: buildSystemInstructions(verticalId),
      messages: [...history, { role: "user", content: message }],
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      temperature: 0.4,
      abortSignal: AbortSignal.timeout(12_000),
    });

    const reply = result.text?.trim();
    if (!reply) {
      return NextResponse.json(
        { fallback: true },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { reply, live: true },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { fallback: true },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }
}
