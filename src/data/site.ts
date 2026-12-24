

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
      "Fast, mobile-friendly websites designed to earn trust and convert Kenyan buyers. From crisp multi-page company sites to interactive 3D product showcases that load quickly anywhere.",
    deliverables: [
      "Custom editorial design built for mobile & desktop",
      "Interactive 3D product models",
      "Google Maps, WhatsApp click-to-order & local SEO",
    ],
  },
  {
    index: "02",
    title: "Business Workflows & Live Databases",
    description:
      "We connect your website directly to the tools that run your daily operations—eliminating manual copy-pasting between WhatsApp messages, notebooks, and spreadsheets.",
    deliverables: [
      "Secure customer database & order tracker",
      "Private Admin dashboard for managing orders & status",
      "Automated workflows to Google Sheets, Gmail & run sheets",
    ],
  },
  {
    index: "03",
    title: "24/7 AI Sales & Support Agents",
    description:
      "Custom AI assistants trained on your exact products, prices, and delivery zones—replying naturally in English, Swahili, and Sheng while capturing real leads round the clock.",
    deliverables: [
      "Fluent English, Swahili & Sheng customer replies",
      "Live catalogue, pricing & delivery-area knowledge",
      "Automated daily summaries & handoff to your team",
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
  "WhatsApp Bookings",
  "Direct M-Pesa Confirmation",
  "Automated Workflows",
  "Customer Database",
  "AI Assistant (English · Swahili · Sheng)",
  "Instant Owner Alerts",
  "7:00 PM Daily Summary",
  "Google-Ready Websites",
];

export const CASE_STUDY_SCREENS: CaseStudyScreen[] = [
  {
    id: "kabudho-flagship",
    index: "01",
    label: "Kabudho Springs",
    title: "Kabudho Springs — Commercial Water Storefront",
    caption:
      "Real studio bottle photography across 500 ml, 5 L, and 18 L formats with multi-pack basket selection, WhatsApp ordering, and checkout saved straight to the customer database.",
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
      "Editorial product catalogue, delivery zones across Nairobi, and frictionless ordering backed by a secure customer database and instant automated alerts.",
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
      "Protected staff dashboard for updating delivery statuses and monitoring the Google Sheets & Gmail alerts, paired with a customer /orders lookup page.",
    image: "/showcase/admin-dash.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/admin",
    liveLabel: "Open /admin live",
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
      "We build your mobile-friendly website, product catalogue, and optional 3D showcase with real copy and crisp typography.",
  },
  {
    index: "03",
    title: "Workflows & AI Wiring",
    duration: "Days 7–12",
    description:
      "We connect your customer database, your Admin dashboard, Google Sheets, Gmail alerts, and your 24/7 AI assistant through automated workflows.",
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
  "Flagship Digital Presence (Setup KSh 65,000 – 120,000)",
  "24/7 AI Lead & Booking Engine (Setup KSh 45,000 – 90,000)",
  "Full Operations & Revenue Automation (Setup KSh 150,000 – 300,000+)",
  "Free 5-Minute Site & WhatsApp Audit",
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
      "Timelines depend on the package. A Flagship Digital Presence website with its live operations desk typically launches within 2–3 weeks. For the 24/7 AI Lead & Booking Engine and Full Operations & Revenue Automation, we confirm the exact launch date during your free 5-minute site & WhatsApp audit.",
  },
  {
    id: "payments",
    question: "How do payments work?",
    answer:
      "We keep it straightforward: 50% deposit to kick off design and engineering, and the remaining 50% on live launch once you have tested everything. Both M-Pesa and bank transfer are accepted.",
  },
  {
    id: "ownership",
    question: "Who owns the domain, website, and customer database?",
    answer:
      "You own 100% of your business assets—your domain name, your website files, and every record in your customer database and Google Sheets. There is zero lock-in.",
  },
  {
    id: "ai-limits",
    question: "How do AI chat limits and overages work?",
    answer:
      "AI usage is included in your monthly care retainer: KSh 10,000 – 15,000 / mo for Flagship Digital Presence (including the on-site AI concierge), KSh 25,000 – 45,000 / mo for the 24/7 AI Lead & Booking Engine, and KSh 50,000 – 85,000 / mo for Full Operations & Revenue Automation. We confirm your expected chat volume during the free audit, and high-volume teams can connect their own AI account.",
  },
  {
    id: "self-updates",
    question: "Can I update prices or products myself?",
    answer:
      "Yes. Depending on how your team prefers to work, we can wire a simple Admin panel or Google Sheet so you update prices and stock yourself, or we can handle all text, image, and price updates for you under Monthly Care.",
  },
];

export type DemoCategory =
  | "Agribusiness"
  | "Hospitality"
  | "Commerce"
  | "Property & Corporate"
  | "Health & Wellness";

export interface FlagshipDemo {
  id: string;
  index: string;
  category: DemoCategory;
  sector: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  displayUrl: string;
  liveUrl: string;
  stack: string[];
  opsLinks: { label: string; url: string }[];
}

export const DEMO_CATEGORIES: ("All" | DemoCategory)[] = [
  "All",
  "Agribusiness",
  "Hospitality",
  "Commerce",
  "Property & Corporate",
  "Health & Wellness",
];

export const FLAGSHIP_DEMOS: FlagshipDemo[] = [
  {
    id: "meadowlay-farm",
    index: "01",
    category: "Agribusiness",
    sector: "Farm, Dairy & Bottled Water",
    name: "Meadowlay Farm & Kabudho Springs",
    tagline: "Kenyan Agribusiness & Spring Water Flagship",
    description:
      "Pasture-raised egg storefront and commercial spring water store with multi-pack baskets, Nairobi delivery zones, and a private admin dashboard.",
    image: "/previews/meadowlay-farm-hero.webp",
    imageAlt:
      "Meadowlay Farm homepage with pasture photography and egg ordering",
    displayUrl: "meadowlay-farm · live demo",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/",
    stack: ["Mobile Website", "3D Showcase", "Customer Database", "Instant Alerts"],
    opsLinks: [
      {
        label: "Kabudho Springs",
        url: "https://farm-template-origin-technologies1.vercel.app/water",
      },
      {
        label: "Admin",
        url: "https://farm-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
  {
    id: "karura-table",
    index: "02",
    category: "Hospitality",
    sector: "Fine Dining Restaurant & Cafe",
    name: "Karura Table",
    tagline: "Nairobi Restaurant & Cafe Flagship",
    description:
      "Full-bleed luxury hospitality design for a Karen dining room, with reservations, takeaway & delivery ordering, and a live kitchen desk.",
    image: "/previews/karura-table-hero.webp",
    imageAlt:
      "Karura Table Nairobi restaurant flagship homepage with full-bleed garden dining room photography",
    displayUrl: "karura-table · live demo",
    liveUrl: "https://restaurant-template-origin-technologies1.vercel.app",
    stack: ["3D Dining Room", "Reservations", "M-Pesa", "AI Maître D'"],
    opsLinks: [
      {
        label: "Ops Desk",
        url: "https://restaurant-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
  {
    id: "meridian-east-africa",
    index: "03",
    category: "Property & Corporate",
    sector: "Corporate SME & Advisory",
    name: "Meridian East Africa",
    tagline: "Kenyan Corporate SME & Advisory Flagship",
    description:
      "Swiss Editorial B2B design for a regional advisory firm, pairing a KSh/USD scope estimator with a client portal and executive CRM.",
    image: "/previews/meridian-east-africa-hero.webp",
    imageAlt:
      "Meridian East Africa Swiss Editorial corporate advisory homepage with 3D East African trade corridor blueprint globe",
    displayUrl: "meridian-east-africa · live demo",
    liveUrl: "https://corporate-sme-template.vercel.app",
    stack: ["3D Trade Globe", "Scope Estimator", "Client Portal", "CRM"],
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
  {
    id: "sora-sanctuary",
    index: "04",
    category: "Health & Wellness",
    sector: "Salon, Spa & Wellness",
    name: "Sora Sanctuary Nairobi",
    tagline: "Holistic Spa, Hair Atelier & Botanical Wellness",
    description:
      "Candlelit Gigiri sanctuary with a ritual menu, membership tiers, and online reservations backed by a live bookings desk.",
    image: "/previews/sora-sanctuary-hero.webp",
    imageAlt:
      "Sora Sanctuary Nairobi spa homepage with limestone arches and warm botanical interior photography",
    displayUrl: "sora-sanctuary · live demo",
    liveUrl: "https://salon-spa-template.vercel.app",
    stack: ["Ritual Menu", "Memberships", "Reservations", "AI Concierge"],
    opsLinks: [
      {
        label: "Bookings Desk",
        url: "https://salon-spa-template.vercel.app/admin",
      },
    ],
  },
  {
    id: "kora-studio",
    index: "05",
    category: "Commerce",
    sector: "Kenyan E-Commerce / DTC Store",
    name: "Kora Studio Nairobi",
    tagline: "Handcrafted Leather, Ceramics & Woven Objects",
    description:
      "Editorial DTC store with studio product photography, a live shopping bag with Nairobi courier zones, M-Pesa checkout, and order tracking.",
    image: "/previews/kora-studio-hero.webp",
    imageAlt:
      "Kora Studio Nairobi e-commerce homepage with handcrafted leather weekender bag photography",
    displayUrl: "kora-studio · live demo",
    liveUrl: "https://ecommerce-template-origin-technologies1.vercel.app",
    stack: ["Shopping Bag", "3D Customizer", "Order Tracker", "AI Stylist"],
    opsLinks: [
      {
        label: "Order Tracker",
        url: "https://ecommerce-template-origin-technologies1.vercel.app/track",
      },
      {
        label: "Orders Desk",
        url: "https://ecommerce-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
  {
    id: "kibo-residences",
    index: "06",
    category: "Property & Corporate",
    sector: "Real Estate & Property Developers",
    name: "Kibo Residences",
    tagline: "Architectural Residences & Villas in Nairobi",
    description:
      "Basalt and limestone property developer site with a filterable listings portfolio, KSh mortgage calculator, and private viewing scheduler.",
    image: "/previews/kibo-residences-hero.webp",
    imageAlt:
      "Kibo Residences real estate homepage with dusk photography of a modern Nairobi residence",
    displayUrl: "kibo-residences · live demo",
    liveUrl: "https://real-estate-template-origin-technologies1.vercel.app",
    stack: ["3D Maquette", "Mortgage Calculator", "Viewings", "Sales CRM"],
    opsLinks: [
      {
        label: "Sales CRM",
        url: "https://real-estate-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
  {
    id: "lavington-clinic",
    index: "07",
    category: "Health & Wellness",
    sector: "Private Clinic & Dental Studio",
    name: "Lavington Dental & Medical",
    tagline: "Private Dental, Aesthetics & Family Medicine",
    description:
      "Calm medical-editorial clinic site with Kenyan insurance guidance, KSh treatment pricing, and online appointment booking.",
    image: "/previews/lavington-clinic-hero.webp",
    imageAlt:
      "Lavington Dental & Medical clinic homepage with bright consultation room photography",
    displayUrl: "lavington-clinic · live demo",
    liveUrl: "https://clinic-template-origin-technologies1.vercel.app",
    stack: ["3D Care Explorer", "Appointments", "Insurance", "Clinic Desk"],
    opsLinks: [
      {
        label: "Clinic Desk",
        url: "https://clinic-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
  {
    id: "mara-rift",
    index: "08",
    category: "Hospitality",
    sector: "Safari, Boutique Hospitality & Travel",
    name: "Mara & Rift Expeditions",
    tagline: "Bespoke Private Kenyan Safaris & Coast Retreats",
    description:
      "Editorial safari operator site with an interactive 3D Kenya circuit map, instant itinerary quotes, and expedition booking.",
    image: "/previews/mara-rift-hero.webp",
    imageAlt:
      "Mara & Rift Expeditions safari homepage with golden-hour Maasai Mara landscape photography",
    displayUrl: "mara-rift · live demo",
    liveUrl: "https://safari-travel-template-origin-technologies1.vercel.app",
    stack: ["3D Circuit Map", "Itinerary Quotes", "Bookings", "AI Concierge"],
    opsLinks: [
      {
        label: "Expeditions Desk",
        url: "https://safari-travel-template-origin-technologies1.vercel.app/admin",
      },
    ],
  },
];

export interface ServicePackage {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  recommended?: boolean;
  setupLabel: string;
  setupPrice: string;
  setupNote?: string;
  retainerPrice: string;
  includes: string[];
  bestFor: string;
  cta: string;
  selectOption: string;
  goals: string;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "flagship-presence",
    index: "01",
    name: "Flagship Digital Presence",
    subtitle: "Website + Live Desk",
    setupLabel: "Setup · one-time",
    setupPrice: "KSh 65,000 – 120,000",
    retainerPrice: "KSh 10,000 – 15,000 / mo",
    includes: [
      "Custom-branded industry website adapted from our flagship templates",
      "Mobile-first booking or ordering flow",
      "Live /admin operations desk for your team",
      "On-site AI concierge for visitor questions",
      "Hosting & monthly updates",
    ],
    bestFor:
      "Restaurants, salons, clinics, farms, and SMEs upgrading their digital presence.",
    cta: "Start a Project",
    selectOption: "Flagship Digital Presence (Setup KSh 65,000 – 120,000)",
    goals:
      "I'd like to discuss the Flagship Digital Presence package (Website + Live Desk) for my business.",
  },
  {
    id: "ai-lead-engine",
    index: "02",
    name: "24/7 AI Lead & Booking Engine",
    subtitle: "WhatsApp & Instagram AI",
    recommended: true,
    setupLabel: "Setup",
    setupPrice: "KSh 45,000 – 90,000",
    retainerPrice: "KSh 25,000 – 45,000 / mo",
    includes: [
      "WhatsApp & Instagram AI assistant answering FAQs 24/7",
      "Qualifies leads, books appointments, or takes orders",
      "Every inquiry logged into a live CRM",
      "Instant owner alerts on new leads & bookings",
      "Automatic follow-up on unbooked quotes after 24–48 hours",
    ],
    bestFor:
      "Clinics, real estate agencies, safari operators, salons, and DTC stores losing leads to slow WhatsApp replies.",
    cta: "Book a Free 5-Minute Site & WhatsApp Audit",
    selectOption: "24/7 AI Lead & Booking Engine (Setup KSh 45,000 – 90,000)",
    goals:
      "I'd like a free 5-minute site & WhatsApp audit and to discuss the 24/7 AI Lead & Booking Engine package.",
  },
  {
    id: "full-operations",
    index: "03",
    name: "Full Operations & Revenue Automation",
    subtitle: "Premium · Tiers 1 & 2 included",
    setupLabel: "Setup",
    setupPrice: "KSh 150,000 – 300,000+",
    retainerPrice: "KSh 50,000 – 85,000 / mo",
    includes: [
      "Everything in Flagship Digital Presence & AI Lead Engine",
      "Automated invoice & receipt extraction into spreadsheets or accounting tools",
      "M-Pesa confirmation workflows",
      "Daily & weekly owner revenue digests",
      "Private internal AI assistant trained on your pricing & SOPs",
    ],
    bestFor:
      "Multi-branch clinics, property developers, corporate SMEs, and high-ticket safari firms.",
    cta: "Start a Project",
    selectOption:
      "Full Operations & Revenue Automation (Setup KSh 150,000 – 300,000+)",
    goals:
      "I'd like to discuss the Full Operations & Revenue Automation package for my business.",
  },
];
