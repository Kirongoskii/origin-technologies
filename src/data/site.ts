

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
    title: "Websites & 3D showcases",
    description:
      "Mobile-friendly company websites and interactive 3D showcases.",
    deliverables: [
      "Custom mobile and desktop design",
      "Interactive 3D product models",
      "Google Maps, local search and WhatsApp ordering",
    ],
  },
  {
    index: "02",
    title: "Workflows & databases",
    description:
      "Connect your website, customer records and daily operations.",
    deliverables: [
      "Customer database and order tracking",
      "Private admin dashboard",
      "Automatic updates to Google Sheets and Gmail",
    ],
  },
  {
    index: "03",
    title: "AI sales and support",
    description:
      "Answers customers 24/7 using your products, prices and delivery areas.",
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
      "Live demo and agreed scope and price.",
  },
  {
    index: "02",
    title: "Design and build",
    duration: "Days 2–6",
    description:
      "Mobile-friendly website and product catalogue.",
  },
  {
    index: "03",
    title: "Connect your tools",
    duration: "Days 7–12",
    description:
      "Connect your database, dashboard, alerts and AI assistant.",
  },
  {
    index: "04",
    title: "Launch",
    duration: "Final step",
    description:
      "Testing, staff training and optional monthly care.",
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
  "Starter Website (Setup KSh 20,000 + KSh 2,000/month)",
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
    question: "What's included in the Starter Website?",
    answer: "One page with your business details, products or services, prices and a WhatsApp button. It costs KSh 20,000 setup plus KSh 2,000/month for hosting, small text and price updates, and help when needed.",
  },
  {
    id: "payments",
    question: "How do payments work?",
    answer: "You pay 50% to start and 50% on launch after testing, by M-Pesa or bank transfer. Starter Website is KSh 10,000 to start and KSh 10,000 on launch, plus KSh 2,000/month.",
  },
  {
    id: "launch-speed",
    question: "How long does it take?",
    answer: "Flagship Digital Presence usually takes 2–3 weeks. For other packages, we agree the delivery date with you before building.",
  },
  {
    id: "ownership",
    question: "What do I own?",
    answer: "You own your domain, website files, customer database and Google Sheets, with no lock-in.",
  },
  {
    id: "ai-limits",
    question: "Is AI usage included?",
    answer: "Yes, AI usage is included in the monthly fees for Flagship Digital Presence, 24/7 AI Lead & Booking Engine and Full Operations & Revenue Automation. High-volume teams can use their own AI account.",
  },
  {
    id: "self-updates",
    question: "Can I update my website?",
    answer: "Packages with an admin panel let you update prices and products yourself. With Starter Website, we make small text and price updates for KSh 2,000/month.",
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
      "Egg and water ordering with Nairobi delivery zones.",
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
      "Reservations, takeaway and delivery orders.",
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
      "Project estimates, client portal and customer records.",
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
      "Treatments, memberships and online bookings.",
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
      "M-Pesa checkout, courier delivery and order tracking.",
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
      "Property listings, mortgage calculator and viewings.",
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
      "Treatment prices, insurance information and appointments.",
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
      "Safari map, itinerary quotes and bookings.",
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
    cta: "Start a project",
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
    cta: "Start a project",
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
    cta: "Start a project",
    selectOption:
      "Full Operations & Revenue Automation (Setup KSh 150,000 – 300,000+)",
    goals:
      "I'd like to discuss the Full Operations & Revenue Automation package for my business.",
  },
];
