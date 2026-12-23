// Deterministic, client-side scenario engine for the Interactive AI Employee Sandbox.
// No external LLM calls: every reply is produced by keyword/rule matching below.

export type SandboxVerticalId = "clinic" | "realestate" | "restaurant" | "salon";

export interface SandboxService {
  name: string;
  price: string;
  keywords: string[];
}

export interface SandboxPrompt {
  label: string;
  text: string;
  kind: "english" | "swahili" | "pricing" | "confirm";
}

export interface SandboxVertical {
  id: SandboxVerticalId;
  tab: string;
  business: string;
  location: string;
  table: string;
  owner: string;
  hours: string;
  services: SandboxService[];
  defaultService: string;
  slots: string[];
  bookingNoun: string;
  prompts: SandboxPrompt[];
  digestBase: { leads: number; bookings: number };
}

export const SANDBOX_VERTICALS: SandboxVertical[] = [
  {
    id: "clinic",
    tab: "Private Clinic",
    business: "Lavington Dental",
    location: "Lavington, Nairobi",
    table: "public.clinic_bookings",
    owner: "Dr. Achieng",
    hours: "Mon–Sat · 8:00 AM – 6:00 PM",
    services: [
      {
        name: "Dental check-up & cleaning",
        price: "KSh 3,500",
        keywords: ["cleaning", "check-up", "checkup", "check up", "scaling", "kusafisha"],
      },
      {
        name: "Teeth whitening",
        price: "KSh 15,000",
        keywords: ["whitening", "whiten", "bleaching"],
      },
      {
        name: "Braces consultation",
        price: "KSh 2,000",
        keywords: ["braces", "orthodont"],
      },
      {
        name: "Tooth extraction",
        price: "from KSh 4,000",
        keywords: ["extraction", "extract", "remove tooth", "kung'oa"],
      },
    ],
    defaultService: "Dental check-up & cleaning",
    slots: ["Today 5:30 PM", "Tomorrow 10:00 AM", "Tomorrow 2:30 PM"],
    bookingNoun: "appointment",
    prompts: [
      {
        label: "English enquiry",
        text: "Hi, I'd like to book a teeth cleaning this week.",
        kind: "english",
      },
      {
        label: "Swahili / Sheng",
        text: "Habari, mna slots leo jioni?",
        kind: "swahili",
      },
      {
        label: "Pricing question",
        text: "How much is teeth whitening?",
        kind: "pricing",
      },
      {
        label: "Booking confirmation",
        text: "Yes, please confirm the 5:30 PM slot. My name is Wanjiku.",
        kind: "confirm",
      },
    ],
    digestBase: { leads: 11, bookings: 6 },
  },
  {
    id: "realestate",
    tab: "Real Estate",
    business: "Kibo Residences",
    location: "Kilimani, Nairobi",
    table: "public.realestate_bookings",
    owner: "Brian (Sales Lead)",
    hours: "Viewings daily · 9:00 AM – 5:00 PM",
    services: [
      {
        name: "2-bedroom apartment viewing",
        price: "Rent KSh 85,000 / month",
        keywords: ["2 bedroom", "2-bedroom", "two bedroom", "2br", "2 br"],
      },
      {
        name: "3-bedroom apartment viewing",
        price: "Rent KSh 120,000 / month",
        keywords: ["3 bedroom", "3-bedroom", "three bedroom", "3br", "3 br"],
      },
      {
        name: "Studio apartment viewing",
        price: "Rent KSh 55,000 / month",
        keywords: ["studio", "bedsitter"],
      },
      {
        name: "Site visit",
        price: "Free viewing",
        keywords: ["viewing", "site visit", "visit", "tour", "kuona"],
      },
    ],
    defaultService: "Site visit",
    slots: ["Today 4:00 PM", "Saturday 11:00 AM", "Saturday 3:00 PM"],
    bookingNoun: "viewing",
    prompts: [
      {
        label: "English enquiry",
        text: "Hello, is the 2 bedroom apartment still available?",
        kind: "english",
      },
      {
        label: "Swahili / Sheng",
        text: "Niaje, naweza kuja kuona nyumba Saturday?",
        kind: "swahili",
      },
      {
        label: "Pricing question",
        text: "Bei ya 3 bedroom ni ngapi?",
        kind: "pricing",
      },
      {
        label: "Booking confirmation",
        text: "Sawa, confirm my viewing for Saturday 11 AM. I'm Kevin.",
        kind: "confirm",
      },
    ],
    digestBase: { leads: 18, bookings: 5 },
  },
  {
    id: "restaurant",
    tab: "Restaurant",
    business: "Karura Table",
    location: "Gigiri, Nairobi",
    table: "public.restaurant_bookings",
    owner: "Njeri (Floor Manager)",
    hours: "Tue–Sun · 12:00 PM – 10:30 PM",
    services: [
      {
        name: "Dinner table reservation",
        price: "No booking fee · à la carte",
        keywords: ["dinner", "supper", "chakula cha jioni", "table for"],
      },
      {
        name: "Sunday brunch booking",
        price: "KSh 3,200 per person",
        keywords: ["brunch"],
      },
      {
        name: "Private dining room",
        price: "from KSh 25,000",
        keywords: ["private", "event", "birthday", "corporate", "party"],
      },
      {
        name: "Lunch reservation",
        price: "Set lunch KSh 1,800",
        keywords: ["lunch", "chakula cha mchana"],
      },
    ],
    defaultService: "Dinner table reservation",
    slots: ["Tonight 7:00 PM", "Tonight 8:30 PM", "Tomorrow 7:30 PM"],
    bookingNoun: "reservation",
    prompts: [
      {
        label: "English enquiry",
        text: "Hi, can I book a table for 4 for dinner tonight?",
        kind: "english",
      },
      {
        label: "Swahili / Sheng",
        text: "Habari, mna meza leo jioni?",
        kind: "swahili",
      },
      {
        label: "Pricing question",
        text: "How much is the Sunday brunch?",
        kind: "pricing",
      },
      {
        label: "Booking confirmation",
        text: "Yes, confirm 7 PM for 4 people. Name is Amina.",
        kind: "confirm",
      },
    ],
    digestBase: { leads: 24, bookings: 14 },
  },
  {
    id: "salon",
    tab: "Salon & Spa",
    business: "Sora Sanctuary",
    location: "Westlands, Nairobi",
    table: "public.salon_bookings",
    owner: "Faith (Spa Manager)",
    hours: "Mon–Sun · 9:00 AM – 8:00 PM",
    services: [
      {
        name: "Signature massage (60 min)",
        price: "KSh 6,500",
        keywords: ["massage", "masaji"],
      },
      {
        name: "Gel manicure & pedicure",
        price: "KSh 4,000",
        keywords: ["manicure", "pedicure", "nails", "gel", "kucha"],
      },
      {
        name: "Knotless braids",
        price: "from KSh 5,500",
        keywords: ["braid", "knotless", "kusuka"],
      },
      {
        name: "Facial treatment",
        price: "KSh 5,000",
        keywords: ["facial", "uso"],
      },
    ],
    defaultService: "Signature massage (60 min)",
    slots: ["Today 6:00 PM", "Tomorrow 11:00 AM", "Tomorrow 4:00 PM"],
    bookingNoun: "appointment",
    prompts: [
      {
        label: "English enquiry",
        text: "Hello, I'd like to book a massage for tomorrow.",
        kind: "english",
      },
      {
        label: "Swahili / Sheng",
        text: "Habari, mna slots leo jioni?",
        kind: "swahili",
      },
      {
        label: "Pricing question",
        text: "Gel manicure ni bei gani?",
        kind: "pricing",
      },
      {
        label: "Booking confirmation",
        text: "Ndio, confirm today 6 PM massage. I'm Sharon.",
        kind: "confirm",
      },
    ],
    digestBase: { leads: 16, bookings: 9 },
  },
];

export type Language = "English" | "Swahili" | "Sheng" | "Swahili / English";
export type Intent =
  | "greeting"
  | "availability"
  | "pricing"
  | "booking_request"
  | "booking_confirmation"
  | "human_handoff"
  | "general_enquiry";

export interface SandboxAnalysis {
  name: string | null;
  service: string;
  serviceMatched: boolean;
  price: string;
  preferred_time: string | null;
  party_size: number | null;
  language: Language;
  intent: Intent;
  confidence: number;
}

const SWAHILI_WORDS = [
  "habari", "mna", "leo", "jioni", "bei", "ngapi", "gani", "nataka", "asante",
  "sawa", "ndio", "ndiyo", "kesho", "nyumba", "kuona", "naweza", "tafadhali",
  "meza", "jambo", "mambo", "sasa", "karibu", "nisaidie", "nina", "gani?",
  "mchana", "asubuhi", "usiku", "wikiendi", "saa",
];
const SHENG_WORDS = ["niaje", "sasa fit", "vipi", "poa", "maze", "uko aje", "msee", "fit?"];

function detectLanguage(lower: string): Language {
  const words = lower.split(/[^a-z'?]+/).filter(Boolean);
  const sw = SWAHILI_WORDS.filter((w) => words.includes(w.replace("?", ""))).length;
  const sheng = SHENG_WORDS.some((w) => lower.includes(w));
  if (sheng) return sw > 0 ? "Sheng" : "Sheng";
  if (sw === 0) return "English";
  const englishMarkers = ["the", "is", "how", "much", "please", "confirm", "book", "i", "my", "can"];
  const en = englishMarkers.filter((w) => words.includes(w)).length;
  return en >= 2 ? "Swahili / English" : "Swahili";
}

function extractName(text: string): string | null {
  const patterns = [
    /(?:my name is|name is|name's|i am|i'm|this is|naitwa|jina langu ni|mimi ni)\s+([A-Za-z'\u2019-]{2,20})/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) {
      const candidate = m[1];
      if (/^(looking|interested|good|fine|ok|okay|here)$/i.test(candidate)) continue;
      return candidate.charAt(0).toUpperCase() + candidate.slice(1);
    }
  }
  return null;
}

function extractTime(lower: string): string | null {
  const clock = lower.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)\b/);
  const day = lower.match(
    /\b(today|tonight|tomorrow|leo|kesho|monday|tuesday|wednesday|thursday|friday|saturday|sunday|jumamosi|weekend|this week)\b/
  );
  const part = lower.match(/\b(morning|afternoon|evening|jioni|mchana|asubuhi|usiku|lunch|dinner|brunch)\b/);
  const parts: string[] = [];
  if (day) {
    const d = day[1];
    parts.push(
      d === "leo" ? "Today" : d === "kesho" ? "Tomorrow" : d === "jumamosi" ? "Saturday" : d.charAt(0).toUpperCase() + d.slice(1)
    );
  }
  if (clock) {
    const h = clock[1];
    const m = clock[2] ?? "00";
    const ap = clock[3].startsWith("a") ? "AM" : "PM";
    parts.push(`${h}:${m} ${ap}`);
  } else if (part) {
    const p = part[1];
    const map: Record<string, string> = {
      jioni: "evening",
      usiku: "evening",
      mchana: "afternoon",
      asubuhi: "morning",
    };
    const label = map[p] ?? p;
    if (!(day && day[1] === "tonight" && label === "evening"))
      parts.push(label.charAt(0).toUpperCase() + label.slice(1));
  }
  return parts.length ? parts.join(" · ") : null;
}

function extractParty(lower: string): number | null {
  const m =
    lower.match(/(?:table for|for|party of|watu)\s+(\d{1,2})\b/) ||
    lower.match(/\b(\d{1,2})\s+(?:people|persons|guests|pax|watu)/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return n >= 1 && n <= 40 ? n : null;
}

export function analyzeMessage(
  text: string,
  vertical: SandboxVertical,
  previous: SandboxAnalysis | null
): SandboxAnalysis {
  const lower = text.toLowerCase();
  const language = detectLanguage(lower);

  const matched = vertical.services.find((s) =>
    s.keywords.some((k) => lower.includes(k))
  );
  const fallback =
    previous?.service ??
    vertical.services.find((s) => s.name === vertical.defaultService)?.name ??
    vertical.services[0].name;
  const service = matched?.name ?? fallback;
  const price =
    vertical.services.find((s) => s.name === service)?.price ??
    vertical.services[0].price;

  const name = extractName(text) ?? previous?.name ?? null;
  const preferred_time = extractTime(lower) ?? previous?.preferred_time ?? null;
  const party_size = extractParty(lower) ?? previous?.party_size ?? null;

  const isConfirm =
    /\b(confirm|yes|ndio|ndiyo|sawa|book it|that works|sounds good|perfect|okay|ok)\b/.test(lower) &&
    !/\?\s*$/.test(lower.trim()) ;
  const isPrice = /\b(price|prices|pricing|cost|how much|bei|ngapi|gani|charges?|fee|rate)\b/.test(lower);
  const isAvail = /\b(slots?|available|availability|free|nafasi|open|mna)\b/.test(lower);
  const isBook = /\b(book|booking|reserve|reservation|appointment|viewing|schedule|nataka)\b/.test(lower);
  const isHuman = /\b(human|person|manager|speak to|talk to|call me|agent please|mtu)\b/.test(lower);
  const isGreetingOnly =
    /^(hi|hello|hey|habari|jambo|niaje|mambo|good (morning|afternoon|evening))[\s!.,]*$/.test(lower.trim());

  let intent: Intent = "general_enquiry";
  if (isHuman) intent = "human_handoff";
  else if (isConfirm && (previous !== null || /confirm/.test(lower))) intent = "booking_confirmation";
  else if (isPrice) intent = "pricing";
  else if (isAvail) intent = "availability";
  else if (isBook) intent = "booking_request";
  else if (isGreetingOnly) intent = "greeting";
  else if (matched) intent = "booking_request";

  let confidence = 0.82;
  if (matched) confidence += 0.07;
  if (preferred_time) confidence += 0.05;
  if (intent === "general_enquiry") confidence = 0.64;
  if (intent === "booking_confirmation") confidence = 0.96;
  confidence = Math.min(confidence, 0.98);

  return {
    name,
    service,
    serviceMatched: Boolean(matched) || Boolean(previous?.serviceMatched),
    price,
    preferred_time,
    party_size,
    language,
    intent,
    confidence: Math.round(confidence * 100) / 100,
  };
}

function isSwahiliReply(language: Language) {
  return language === "Swahili" || language === "Sheng";
}

export function buildReply(
  vertical: SandboxVertical,
  a: SandboxAnalysis,
  bookingRef: string
): { text: string; booked: boolean; handoff: boolean } {
  const sw = isSwahiliReply(a.language);
  const who = a.name ? ` ${a.name}` : "";
  const slots = vertical.slots;
  const party = a.party_size ? ` for ${a.party_size}` : "";

  switch (a.intent) {
    case "booking_confirmation": {
      const time = a.preferred_time ?? slots[0];
      return {
        booked: true,
        handoff: false,
        text: sw
          ? `Asante${who}! ${vertical.bookingNoun === "viewing" ? "Viewing" : "Booking"} yako ya ${a.service} (${time}) imethibitishwa. Ref: ${bookingRef}. Tutakutumia ukumbusho saa moja kabla. Karibu ${vertical.business}!`
          : `Confirmed${who}! Your ${a.service.toLowerCase()}${party} is booked for ${time}. Reference ${bookingRef}. We'll send you a reminder an hour before. See you at ${vertical.business}.`,
      };
    }
    case "pricing": {
      const list = vertical.services
        .slice(0, 3)
        .map((s) => `• ${s.name}: ${s.price}`)
        .join("\n");
      return {
        booked: false,
        handoff: false,
        text: sw
          ? `Bei zetu kwa ${a.service}: ${a.price}.\n${list}\nUngependa nibook ${vertical.bookingNoun} ${slots[0]} au ${slots[1]}?`
          : `${a.service} at ${vertical.business} is ${a.price}.\n${list}\nWould you like me to reserve ${slots[0]} or ${slots[1]}?`,
      };
    }
    case "availability":
      return {
        booked: false,
        handoff: false,
        text: sw
          ? `Habari! Ndiyo, tuna nafasi: ${slots.join(", ")}. Ungependa niweke ${vertical.bookingNoun} gani?`
          : `Yes, we have openings: ${slots.join(", ")}. Which one works best for your ${a.service.toLowerCase()}?`,
      };
    case "booking_request":
      return {
        booked: false,
        handoff: false,
        text: sw
          ? `Karibu ${vertical.business}! Kwa ${a.service}, tuna nafasi ${slots[0]} na ${slots[1]}. Niambie inayokufaa na jina lako nikuhakikishie.`
          : `Great choice! For ${a.service.toLowerCase()}${party}${a.preferred_time ? ` (${a.preferred_time.toLowerCase()})` : ""}, I can offer ${slots[0]} or ${slots[1]}. Reply "confirm" with your preferred time and name and I'll lock it in.`,
      };
    case "human_handoff":
      return {
        booked: false,
        handoff: true,
        text: `Of course. I'm alerting ${vertical.owner} right now, and a team member will reply here shortly. I've attached your conversation so you won't need to repeat anything.`,
      };
    case "greeting":
      return {
        booked: false,
        handoff: false,
        text: sw
          ? `Habari! Karibu ${vertical.business}. Naweza kukusaidia na booking, bei au maswali yoyote. Ungependa nini leo?`
          : `Hello, and welcome to ${vertical.business}! I can help with bookings, prices, or any questions. How can I help you today?`,
      };
    default:
      return {
        booked: false,
        handoff: false,
        text: sw
          ? `Asante kwa ujumbe wako. Naweza kukusaidia na ${vertical.services.map((s) => s.name.toLowerCase()).slice(0, 3).join(", ")}. Ungependa kubook ${vertical.bookingNoun}?`
          : `Thanks for your message! At ${vertical.business} we offer ${vertical.services.map((s) => s.name.toLowerCase()).slice(0, 3).join(", ")}. Would you like to book a ${vertical.bookingNoun}? Next openings: ${slots[0]} and ${slots[1]}.`,
      };
  }
}

export function makeBookingRef(vertical: SandboxVertical, seed: number): string {
  const prefix: Record<SandboxVerticalId, string> = {
    clinic: "LD",
    realestate: "KR",
    restaurant: "KT",
    salon: "SS",
  };
  const n = 4100 + ((seed * 37) % 800);
  return `${prefix[vertical.id]}-${n}`;
}
