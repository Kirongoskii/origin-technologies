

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
    title: "Give customers a reason to choose you",
    description:
      "Customers check you online before they call. Show your prices, products and how to order, so they choose you with confidence.",
    deliverables: [
      "Custom mobile and desktop design",
      "Interactive 3D product models",
      "Google Maps, local search and WhatsApp ordering",
    ],
  },
  {
    index: "02",
    title: "Keep every order under control",
    description:
      "Stop copying orders from WhatsApp into notebooks and spreadsheets. Every enquiry and order is saved where your team can find it.",
    deliverables: [
      "Customer database and order tracking",
      "Private admin dashboard",
      "Automatic updates to Google Sheets and Gmail",
    ],
  },
  {
    index: "03",
    title: "Get evenings and busy hours back",
    description:
      "Tired of answering the same questions all day? Your assistant replies 24/7 with your prices, products and delivery areas.",
    deliverables: [
      "English, Swahili and Sheng replies",
      "Current products, prices and delivery areas",
      "Daily summaries and handover to your team",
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
    title: "Kabudho Springs water shop",
    caption:
      "Real studio bottle photography across 500 ml, 5 L, and 18 L formats with multi-pack basket selection, WhatsApp ordering, and checkout saved straight to the customer database.",
    image: "/showcase/water-3d.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/water",
    liveLabel: "Open water shop",
  },
  {
    id: "kabudho-qa",
    index: "02",
    label: "Quality & Wholesale",
    title: "Water quality and wholesale enquiries",
    caption:
      "Transparent mineral composition, bottling quality standards, and a dedicated wholesale distributor enquiry flow built for Nairobi offices, shops, and events.",
    image: "/showcase/water-qa.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/water",
    liveLabel: "See water quality",
  },
  {
    id: "farm-home",
    index: "03",
    label: "Farm shop",
    title: "Meadowlay Farm shop and ordering",
    caption:
      "A product catalogue, delivery zones across Nairobi and simple ordering, saved to a secure customer database with instant alerts.",
    image: "/showcase/farm-home.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/",
    liveLabel: "Open farm shop",
  },
  {
    id: "admin-orders",
    index: "04",
    label: "Order tracking",
    title: "Order tracking and owner portal",
    caption:
      "Customers can follow their orders on a tracking page, while staff update delivery statuses from a protected owner portal.",
    image: "/showcase/orders-tracker.png",
    liveUrl: "https://farm-template-origin-technologies1.vercel.app/orders",
    liveLabel: "Open order tracking",
  },
];

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discovery",
    duration: "Day 1",
    description:
      "See a live demo and agree exactly what we'll build and what it costs.",
  },
  {
    index: "02",
    title: "Design and build",
    duration: "Days 2–6",
    description:
      "We build a mobile-friendly website that helps customers order or book.",
  },
  {
    index: "03",
    title: "Connect your tools",
    duration: "Days 7–12",
    description:
      "We connect your customer records, alerts and AI assistant so enquiries don't slip away.",
  },
  {
    index: "04",
    title: "Launch",
    duration: "Final step",
    description:
      "You test everything and your team learns to use it before you pay the balance.",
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
  "Starter Website (Setup KSh 20,000 + KSh 3,000/month)",
];

export const STARTER_PACKAGE_OPTION = PACKAGE_SELECT_OPTIONS[5];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "starter-website",
    question: "Can I start with something small?",
    answer: "Yes. Starter Website costs KSh 20,000 setup plus KSh 3,000/month. You get one page with your business details, prices and a WhatsApp button, with hosting, small text and price updates, and help when needed.",
  },
  {
    id: "why-website",
    question: "I already use Facebook and WhatsApp. Why need a website?",
    answer: "Keep using both. Your own website helps people find you on Google and shows new customers your prices, location and services. It also gives them one place to learn about you before they message you.",
  },
  {
    id: "payments",
    question: "How do I pay, and when?",
    answer: "Pay 50% to start and 50% on launch, after testing everything, by M-Pesa or bank transfer. For Starter Website, that's KSh 10,000 to start and KSh 10,000 on launch, plus KSh 3,000/month.",
  },
  {
    id: "launch-speed",
    question: "How long until I launch?",
    answer: "Flagship Digital Presence usually takes 2–3 weeks. For Starter Website, we agree the delivery date once we receive your deposit and your business details, photos and prices.",
  },
  {
    id: "ownership",
    question: "Will the website belong to me?",
    answer: "Yes. You own your domain, website files, customer database and Google Sheets. There's no lock-in.",
  },
  {
    id: "ai-limits",
    question: "Will I pay extra for AI replies?",
    answer: "AI usage is included in the monthly fees for Flagship Digital Presence, 24/7 AI Lead & Booking Engine and Full Operations & Revenue Automation. If you get a high volume of chats, you can connect your own AI account.",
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
      "Shoppers order water or eggs and choose their Nairobi delivery area.",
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
      "Diners book a table or order takeaway without calling.",
    image: "/previews/karura-table-hero.webp",
    imageAlt:
      "Karura Table Nairobi restaurant flagship homepage with full-bleed garden dining room photography",
    displayUrl: "karura-table · live demo",
    liveUrl: "https://restaurant-template-origin-technologies1.vercel.app",
    stack: ["Dining Room Map", "Reservations", "M-Pesa", "AI Assistant"],
    opsLinks: [
      {
        label: "Staff desk",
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
      "Prospective clients estimate project costs and get in touch.",
    image: "/previews/meridian-east-africa-hero.webp",
    imageAlt:
      "Meridian East Africa advisory homepage with a map of its East African offices",
    displayUrl: "meridian-east-africa · live demo",
    liveUrl: "https://corporate-sme-template.vercel.app",
    stack: ["Office Map", "Fee Estimator", "Client Portal", "Customer Records"],
    opsLinks: [
      {
        label: "Client Portal",
        url: "https://corporate-sme-template.vercel.app/portal",
      },
      {
        label: "Records",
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
      "Clients compare treatments and book their appointment online.",
    image: "/previews/sora-sanctuary-hero.webp",
    imageAlt:
      "Sora Sanctuary Nairobi spa homepage with limestone arches and warm botanical interior photography",
    displayUrl: "sora-sanctuary · live demo",
    liveUrl: "https://salon-spa-template.vercel.app",
    stack: ["Treatment Menu", "Memberships", "Bookings", "AI Assistant"],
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
    sector: "Kenyan Online Shop",
    name: "Kora Studio Nairobi",
    tagline: "Handcrafted Leather, Ceramics & Woven Objects",
    description:
      "Shoppers pay by M-Pesa and track their delivery.",
    image: "/previews/kora-studio-hero.webp",
    imageAlt:
      "Kora Studio Nairobi e-commerce homepage with handcrafted leather weekender bag photography",
    displayUrl: "kora-studio · live demo",
    liveUrl: "https://ecommerce-template-origin-technologies1.vercel.app",
    stack: ["Shopping Bag", "3D Customizer", "Order Tracker", "AI Assistant"],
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
      "Buyers browse properties, calculate mortgages and book viewings.",
    image: "/previews/kibo-residences-hero.webp",
    imageAlt:
      "Kibo Residences real estate homepage with dusk photography of a modern Nairobi residence",
    displayUrl: "kibo-residences · live demo",
    liveUrl: "https://real-estate-template-origin-technologies1.vercel.app",
    stack: ["Listings", "Mortgage Calculator", "Viewings", "Sales Records"],
    opsLinks: [
      {
        label: "Sales desk",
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
      "Patients check prices and insurance, then book an appointment.",
    image: "/previews/lavington-clinic-hero.webp",
    imageAlt:
      "Lavington Dental & Medical clinic homepage with bright consultation room photography",
    displayUrl: "lavington-clinic · live demo",
    liveUrl: "https://clinic-template-origin-technologies1.vercel.app",
    stack: ["Services & Prices", "Appointments", "Insurance", "Clinic Desk"],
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
      "Travellers explore Kenya, get a quote and book their safari.",
    image: "/previews/mara-rift-hero.webp",
    imageAlt:
      "Mara & Rift Expeditions safari homepage with golden-hour Maasai Mara landscape photography",
    displayUrl: "mara-rift · live demo",
    liveUrl: "https://safari-travel-template-origin-technologies1.vercel.app",
    stack: ["Safari Map", "Itinerary Quotes", "Bookings", "AI Assistant"],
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
      "Custom website from our flagship templates",
      "Mobile bookings or orders",
      "Private admin dashboard",
      "Website AI assistant",
      "Hosting & monthly updates",
    ],
    bestFor:
      "Restaurants, salons, clinics, farms and small businesses",
    cta: "Get my Flagship quote",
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
      "24/7 WhatsApp & Instagram AI replies",
      "Lead screening, bookings and orders",
      "Every enquiry saved to customer records",
      "Instant lead and booking alerts",
      "Quote follow-ups after 24–48 hours",
    ],
    bestFor:
      "Clinics, real estate, safaris, salons and online shops",
    cta: "Get my AI assistant quote",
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
      "Everything in Flagship Digital Presence and 24/7 AI Lead & Booking Engine",
      "Automatic invoice and receipt copying",
      "M-Pesa payment confirmations",
      "Daily and weekly revenue summaries",
      "Private AI assistant for your pricing and procedures",
    ],
    bestFor:
      "Multi-branch clinics, property developers, companies and safari firms",
    cta: "Get my full operations quote",
    selectOption:
      "Full Operations & Revenue Automation (Setup KSh 150,000 – 300,000+)",
    goals:
      "I'd like to discuss the Full Operations & Revenue Automation package for my business.",
  },
];
