export interface PackageTier {
  id: string;
  index: string;
  name: string;
  price: string;
  turnaround: string;
  summary: string;
  recommended?: boolean;
  features: string[];
}

export interface RetainerTier {
  id: string;
  index: string;
  name: string;
  price: string;
  summary: string;
  recommended?: boolean;
  features: string[];
}

export interface CaseStudyScreen {
  id: string;
  index: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  liveUrl: string;
  liveLabel: string;
}

export interface EstimatorOption {
  id: string;
  label: string;
  detail: string;
  minAdd: number;
  maxAdd: number;
  tierWeight: 1 | 2 | 3;
}

export const CONTACT = {
  agencyName: "Origin Technologies",
  location: "Nairobi, Kenya",
  whatsappDisplay: "+254 113 196 070",
  whatsappNumber: "254113196070",
  whatsappUrl: "https://wa.me/254113196070",
  email: "kirongobusiness@gmail.com",
};

export const CAPABILITIES = [
  {
    index: "01",
    title: "Websites & 3D Product Showcases",
    description:
      "Fast, mobile-first Next.js websites designed to earn trust and convert Kenyan buyers. From crisp multi-page company sites to interactive Three.js 3D product showcases hosted on Vercel Edge.",
    deliverables: [
      "Custom editorial UI built for mobile & desktop",
      "Interactive 3D product models (Three.js)",
      "Google Maps, WhatsApp click-to-order & local SEO",
    ],
  },
  {
    index: "02",
    title: "Business Workflows & Live Databases",
    description:
      "We connect your website directly to the tools that run your daily operations—eliminating manual copy-pasting between WhatsApp messages, notebooks, and spreadsheets.",
    deliverables: [
      "Supabase Postgres database & customer order tracker",
      "Private Admin dashboard for managing orders & status",
      "Automated n8n pipelines to Google Sheets, Gmail & run sheets",
    ],
  },
  {
    index: "03",
    title: "24/7 AI Sales & Support Agents",
    description:
      "Custom Gemini AI assistants trained on your exact products, prices, and delivery zones—replying naturally in English, Swahili, and Sheng while capturing real leads round the clock.",
    deliverables: [
      "Fluent English, Swahili & Sheng customer replies",
      "Live catalogue, pricing & delivery-area knowledge",
      "Automated daily digests & human handoff via n8n",
    ],
  },
];

export const INDUSTRIES = [
  "Farms & Agribusiness",
  "Water Distributors",
  "Clinics & Pharmacies",
  "Salons & Spas",
  "Restaurants & Cafes",
  "Retail & E-Commerce",
  "Real Estate",
  "Logistics & Delivery",
];

export const MARQUEE_ITEMS = [
  "Next.js 16",
  "Three.js 3D Showcases",
  "Supabase Postgres",
  "n8n Business Automations",
  "Gemini AI (English · Swahili · Sheng)",
  "Google Sheets & Gmail Alerts",
  "WhatsApp & M-Pesa-Ready Flows",
  "Vercel Edge Hosting",
];

export const CASE_STUDY_SCREENS: CaseStudyScreen[] = [
  {
    id: "kabudho-flagship",
    index: "01",
    label: "Kabudho Springs",
    title: "Kabudho Springs — Commercial Water Storefront",
    caption:
      "Real studio bottle photography across 500 ml, 5 L, and 18 L formats with multi-pack basket selection, WhatsApp ordering, and direct Supabase checkout.",
    image: "/showcase/water-3d.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/water",
    liveLabel: "Open /water live",
  },
  {
    id: "kabudho-qa",
    index: "02",
    label: "Quality & Wholesale",
    title: "KEBS-Aligned Mineral Spread & Wholesale Flow",
    caption:
      "Transparent mineral composition, bottling quality standards, and a dedicated wholesale distributor enquiry flow built for Nairobi offices, shops, and events.",
    image: "/showcase/water-qa.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/water",
    liveLabel: "Inspect quality spread",
  },
  {
    id: "farm-home",
    index: "03",
    label: "Farm Storefront",
    title: "Meadowlay Farm — Mobile-First Storefront & Ordering",
    caption:
      "Editorial product catalogue, delivery zones across Nairobi, and frictionless ordering backed by Supabase Postgres and instant n8n webhooks.",
    image: "/showcase/farm-home.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/",
    liveLabel: "Open homepage live",
  },
  {
    id: "admin-orders",
    index: "04",
    label: "Admin & Orders",
    title: "Private Admin Dashboard & Self-Serve Order Tracker",
    caption:
      "Protected staff dashboard for updating delivery statuses and monitoring n8n Google Sheets & Gmail alerts, paired with a customer /orders lookup page.",
    image: "/showcase/admin-dash.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/admin",
    liveLabel: "Open /admin live",
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: "starter",
    index: "01",
    name: "Starter",
    price: "KSh 15,000 – 25,000",
    turnaround: "7-day turnaround",
    summary:
      "A sharp, mobile-first business presence engineered to turn Nairobi visitors into WhatsApp enquiries.",
    features: [
      "Mobile-first landing page or 3–5 page business site",
      "WhatsApp click-to-order / booking integration",
      "Google Maps embed & local Nairobi SEO setup",
      "Fast global hosting on Vercel Edge",
      "Delivered and live within 7 days",
    ],
  },
  {
    id: "professional",
    index: "02",
    name: "Professional",
    price: "KSh 30,000 – 55,000",
    turnaround: "10–14 days",
    recommended: true,
    summary:
      "Full website plus live database, admin panel, and automated order workflows so nothing slips through the cracks.",
    features: [
      "Custom multi-page website tailored to your brand",
      "Live Supabase Postgres database for orders & leads",
      "Customer self-serve order / booking tracker",
      "Private Admin dashboard & Google Sheets / Gmail n8n alerts",
      "AI Sales Assistant setup add-on available (+KSh 15,000, paired with Growth + AI)",
    ],
  },
  {
    id: "premium-ai",
    index: "03",
    name: "Premium + AI",
    price: "KSh 60,000 – 100,000+",
    turnaround: "2–3 weeks",
    summary:
      "Category-leading digital flagship with interactive 3D visuals, a 24/7 multilingual AI agent, and bespoke operations automations.",
    features: [
      "Everything in Professional included",
      "Interactive 3D product showcases built in Three.js",
      "Full 24/7 AI Sales & Support Agent + workflows built in (paired with Pro Ops + AI)",
      "Automated daily digests & rider / staff run sheets",
      "Bespoke n8n workflow & M-Pesa-ready integrations",
    ],
  },
];

export const RETAINERS: RetainerTier[] = [
  {
    id: "care-starter",
    index: "01",
    name: "Starter Care",
    price: "KSh 3,500 / mo",
    summary:
      "Website hosting, uptime monitoring, backups, and minor text or price updates.",
    features: [
      "Managed Vercel hosting & SSL",
      "Uptime monitoring & regular backups",
      "Minor text, image, or price updates each month",
    ],
  },
  {
    id: "care-growth",
    index: "02",
    name: "Growth + AI",
    price: "KSh 8,500 – 12,000 / mo",
    recommended: true,
    summary:
      "Website care plus a 24/7 AI sales assistant up to 1,000 chats/mo (English & Swahili), monthly retraining, and automated order alerts.",
    features: [
      "Everything in Starter Care included",
      "24/7 AI sales assistant up to 1,000 chats/mo (English & Swahili)",
      "Monthly product & price retraining",
      "Automated Google Sheets & Gmail order alerts",
    ],
  },
  {
    id: "care-pro-ops",
    index: "03",
    name: "Pro Ops + AI",
    price: "KSh 18,000 – 25,000 / mo",
    summary:
      "High-volume AI & multi-workflow operations built for busy Kenyan SMEs scaling across WhatsApp and web.",
    features: [
      "Up to 3,000 – 5,000 AI chats/mo included",
      "Multiple n8n workflows (orders, follow-ups, daily digests)",
      "WhatsApp & web AI sales assistant",
      "Priority Nairobi engineering support",
    ],
  },
];

export const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    id: "site",
    label: "Custom Business Website (3–5+ pages)",
    detail: "Mobile-first Next.js design, WhatsApp CTA, SEO & Vercel hosting",
    minAdd: 15000,
    maxAdd: 25000,
    tierWeight: 1,
  },
  {
    id: "db-admin",
    label: "Supabase Database + Admin & Order Tracker",
    detail: "Live order capture, customer lookup page & private staff dashboard",
    minAdd: 15000,
    maxAdd: 20000,
    tierWeight: 2,
  },
  {
    id: "n8n-alerts",
    label: "n8n Google Sheets & Gmail Order Alerts",
    detail: "Every new order logged to Sheets and emailed instantly",
    minAdd: 8000,
    maxAdd: 12000,
    tierWeight: 2,
  },
  {
    id: "three-d",
    label: "Interactive 3D Product Showcase (Three.js)",
    detail: "Rotatable 3D models tailored to your flagship products",
    minAdd: 18000,
    maxAdd: 28000,
    tierWeight: 3,
  },
  {
    id: "ai-agent",
    label: "24/7 AI Sales Agent (English / Swahili / Sheng)",
    detail: "Gemini + n8n assistant trained on your prices & delivery areas",
    minAdd: 18000,
    maxAdd: 25000,
    tierWeight: 3,
  },
];

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discovery & Free Demo",
    duration: "Day 1",
    description:
      "We review your business model, walk you through our live Meadowlay Farm system, and lock in exact scope and KSh pricing.",
  },
  {
    index: "02",
    title: "Design & Engineering",
    duration: "Days 2–6",
    description:
      "We build your responsive Next.js site, product catalogue, and optional 3D showcase with real copy and crisp typography.",
  },
  {
    index: "03",
    title: "Workflows & AI Wiring",
    duration: "Days 7–12",
    description:
      "We connect Supabase, your Admin dashboard, Google Sheets, Gmail alerts, and your 24/7 Gemini AI assistant via n8n.",
  },
  {
    index: "04",
    title: "Launch & Handover",
    duration: "Go Live",
    description:
      "End-to-end live order testing on desktop and mobile, staff walkthrough, and optional monthly care so everything stays fast.",
  },
];

export const BUSINESS_TYPES = [
  "Farm / Agribusiness",
  "Water Distributor",
  "Clinic / Pharmacy",
  "Salon / Spa",
  "Restaurant / Cafe",
  "Retail Shop / E-Commerce",
  "Real Estate",
  "Logistics / Delivery",
  "Other Kenyan SME",
];

export const PACKAGE_SELECT_OPTIONS = [
  "Starter (KSh 15,000 – 25,000)",
  "Professional (KSh 30,000 – 55,000)",
  "Premium + AI (KSh 60,000 – 100,000+)",
  "Monthly Care + AI (KSh 3,500 – 25,000/mo)",
  "Not sure yet — recommend a scope",
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "launch-speed",
    question: "How fast can you launch my website or AI system?",
    answer:
      "Starter websites launch within 7 days. Professional builds (custom multi-page site, Supabase database, Admin dashboard, and n8n Google Sheets/Gmail alerts) take 10–14 days. Premium + AI flagship systems take 2–3 weeks depending on bespoke workflow integrations.",
  },
  {
    id: "payments",
    question: "How do payments work?",
    answer:
      "We keep it straightforward: 50% deposit to kick off design and engineering, and the remaining 50% on live launch once you have tested everything. Both M-Pesa and bank transfer are accepted.",
  },
  {
    id: "ownership",
    question: "Who owns the domain, code, and customer database?",
    answer:
      "You own 100% of your business assets—your domain name, your GitHub repository, and every row in your Supabase database and Google Sheets. There is zero lock-in.",
  },
  {
    id: "ai-limits",
    question: "How do AI chat limits and overages work?",
    answer:
      "Growth + AI (KSh 8,500 – 12,000/mo) covers up to 1,000 English & Swahili AI chats per month. Pro Ops + AI (KSh 18,000 – 25,000/mo) covers 3,000–5,000 chats/mo plus multiple n8n workflows. Extra volume is KSh 2,500 per additional 1,000 chats, or you can connect your own API key for high-volume teams.",
  },
  {
    id: "self-updates",
    question: "Can I update prices or products myself?",
    answer:
      "Yes. Depending on how your team prefers to work, we can wire a simple Admin panel or Google Sheet so you update prices and stock yourself, or we can handle all text, image, and price updates for you under Monthly Care.",
  },
];

export interface FlagshipDemo {
  id: string;
  index: string;
  sector: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  displayUrl: string;
  liveUrl: string;
  highlights: string[];
  opsLinks: { label: string; url: string }[];
}

export const FLAGSHIP_DEMOS: FlagshipDemo[] = [
  {
    id: "karura-table",
    index: "05",
    sector: "Restaurants & Cafes · Nairobi",
    name: "Karura Table",
    tagline: "Nairobi Restaurant & Cafe Flagship",
    description:
      "Full-bleed luxury hospitality design for a Karen dining room, with reservations, online ordering, and a live kitchen desk in one system.",
    image: "/previews/karura-table-hero.webp",
    imageAlt:
      "Karura Table Nairobi restaurant flagship homepage with full-bleed garden dining room photography",
    displayUrl: "karura-table · restaurant & cafe flagship",
    liveUrl: "https://restaurant-template-origin-technologies1.vercel.app",
    highlights: [
      "Full-bleed luxury hospitality design with editorial photography",
      "Interactive Three.js 3D dining room maquette synced to reservations",
      "Takeaway & Nairobi delivery bag with zone fees and M-Pesa checkout",
      "AI Maître D' concierge for menu pairings & bookings",
      "Supabase backend with live /admin kitchen & reservations desk",
    ],
    opsLinks: [
      {
        label: "Ops Desk",
        url: "https://restaurant-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
  {
    id: "meridian-east-africa",
    index: "06",
    sector: "Corporate SME & Advisory · Kenya",
    name: "Meridian East Africa",
    tagline: "Kenyan Corporate SME & Advisory Flagship",
    description:
      "Swiss Editorial / Financial Press B2B design for a regional advisory firm, pairing a scope estimator with a client portal and executive CRM.",
    image: "/previews/meridian-east-africa-hero.webp",
    imageAlt:
      "Meridian East Africa Swiss Editorial corporate advisory homepage with 3D East African trade corridor blueprint globe",
    displayUrl: "meridian-east-africa · corporate sme flagship",
    liveUrl: "https://corporate-sme-template.vercel.app",
    highlights: [
      "Swiss Editorial / Financial Press B2B design system",
      "Interactive Three.js 3D East African trade corridor blueprint globe",
      "KSh/USD Engagement Scope Estimator that pre-fills consultations",
      "AI Advisory Desk assistant for services & engagement questions",
      "Live Supabase Client Portal (try MEA-2026-001) & /admin CRM pipeline",
    ],
    opsLinks: [
      {
        label: "Client Portal",
        url: "https://corporate-sme-template.vercel.app/portal",
      },
      {
        label: "CRM",
        url: "https://corporate-sme-template.vercel.app/admin",
      },
    ],
  },
];

