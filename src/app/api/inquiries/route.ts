import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/inquiries
 * Receives the Origin Technologies project brief / free audit form,
 * stores it in Supabase public.agency_inquiries, and (optionally) forwards
 * a JSON payload to Ian's n8n webhook for an instant Gmail owner alert.
 */

interface InquiryPayload {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  package_tier?: unknown;
  budget_range?: unknown;
  goals?: unknown;
  business_type?: unknown;
  message?: unknown;
  source_page?: unknown;
  website?: unknown; // honeypot
  consent?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous 0/O/1/I

function str(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function makeReference(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (const b of bytes) suffix += REF_ALPHABET[b % REF_ALPHABET.length];
  const year = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
  }).format(new Date());
  return `ORG-${year}-${suffix}`;
}

// Best-effort in-memory throttle per warm instance (not a security boundary).
const hits = new Map<string, number[]>();
function throttled(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

function supabaseConfig() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey =
    process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const key = serviceKey || anonKey;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

async function fireWebhook(payload: Record<string, unknown>) {
  const hook = process.env.N8N_AGENCY_WEBHOOK_URL;
  if (!hook) return false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.N8N_AGENCY_WEBHOOK_SECRET) {
      headers["X-Origin-Webhook-Secret"] = process.env.N8N_AGENCY_WEBHOOK_SECRET;
    }
    const res = await fetch(hook, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch (err) {
    console.error("[inquiries] n8n webhook failed", err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
  if (str(body.website, 200)) {
    return NextResponse.json({ ok: true, reference_code: makeReference() });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again shortly." },
      { status: 429 }
    );
  }

  const name = str(body.name, 120);
  const company = str(body.company, 160);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 40);
  const packageTier = str(body.package_tier, 160);
  const budgetRange = str(body.budget_range, 120);
  const businessType = str(body.business_type, 80);
  const message = str(body.message, 4000);
  const sourcePage = str(body.source_page, 200) || "/";

  const goalsRaw = Array.isArray(body.goals)
    ? body.goals
    : typeof body.goals === "string" && body.goals.trim()
      ? [body.goals]
      : [];
  const goals = goalsRaw
    .map((g) => str(g, 1000))
    .filter(Boolean)
    .slice(0, 12);
  if (businessType) goals.unshift(`Business type: ${businessType}`);

  const errors: Record<string, string> = {};
  if (body.consent !== true)
    errors.consent =
      "Please confirm that we may use your details to reply to you.";
  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";
  if (phone && !/^[+\d][\d\s()+-]{6,}$/.test(phone))
    errors.phone = "Please enter a valid phone / WhatsApp number.";
  if (!email && !phone)
    errors.contact = "Please provide an email or phone number.";

  if (Object.keys(errors).length) {
    return NextResponse.json(
      { ok: false, error: Object.values(errors)[0], fields: errors },
      { status: 422 }
    );
  }

  const cfg = supabaseConfig();
  if (!cfg) {
    console.error("[inquiries] Supabase env vars are not configured");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Online submission is temporarily unavailable. Please send your brief on WhatsApp or email.",
      },
      { status: 503 }
    );
  }

  let reference = "";
  let stored = false;
  for (let attempt = 0; attempt < 4 && !stored; attempt++) {
    reference = makeReference();
    const res = await fetch(`${cfg.url}/rest/v1/agency_inquiries`, {
      method: "POST",
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        reference_code: reference,
        name,
        company: company || null,
        email,
        phone: phone || null,
        package_tier: packageTier || null,
        budget_range: budgetRange || null,
        goals: goals.length ? goals : null,
        message: message || null,
        source_page: sourcePage,
        status: "new",
      }),
      cache: "no-store",
    });

    if (res.ok) {
      stored = true;
      break;
    }
    const text = await res.text();
    if (res.status === 409 && text.includes("reference_code")) continue; // collision, retry
    console.error("[inquiries] Supabase insert failed", res.status, text);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't save your brief just now. Please send it on WhatsApp or email.",
      },
      { status: 502 }
    );
  }

  if (!stored) {
    return NextResponse.json(
      { ok: false, error: "Could not allocate a reference code. Please retry." },
      { status: 500 }
    );
  }

  const receivedAt = new Date().toISOString();
  const alertSent = await fireWebhook({
    event: "agency_inquiry.created",
    reference_code: reference,
    name,
    company: company || null,
    email,
    phone: phone || null,
    business_type: businessType || null,
    package_tier: packageTier || null,
    budget_range: budgetRange || null,
    goals,
    message: message || null,
    source_page: sourcePage,
    received_at: receivedAt,
    received_at_eat: new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Nairobi",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(receivedAt)),
  });

  return NextResponse.json({
    ok: true,
    reference_code: reference,
    alert_dispatched: alertSent,
  });
}
