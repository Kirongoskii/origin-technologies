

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
      "Google Maps, WhatsApp ordering and local Google search",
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
    title: "24/7 AI Sales & Support Assistant",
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
    title: "Workflows & AI Setup",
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
    id: "why-website",
    question: "I'm already on Instagram and WhatsApp. Why do I need a website?",
    answer:
      "Your website is yours: it doesn't depend on a social feed or an account that can be locked. It helps people who search on Google find you, gives new customers confidence before they pay a deposit, and answers common questions about prices, location and availability so your staff don't have to repeat them all day.",
  },
  {
    id: "launch-speed",
    question: "How fast can you launch my website or AI system?",
    answer:
      "Timelines depend on the package. For a Starter Website, we agree on the delivery date once we receive your deposit and your business details, photos and prices. A Flagship Digital Presence website with its live operations desk typically launches within 2–3 weeks. For the 24/7 AI Lead & Booking Engine and Full Operations & Revenue Automation, we confirm the exact launch date during your free 5-minute site & WhatsApp audit.",
  },
  {
    id: "starter-website",
    question: "What is included in the KSh 20,000 Starter Website?",
    answer:
      "Starter Website costs KSh 20,000 for setup, plus KSh 2,000 per month. It is a one-page website that works on phones and computers. It shows your business name, logo and photos, services or products with prices, location and contact details, plus a button that sends enquiries to your WhatsApp. One round of changes before launch and help getting the website online are included. It does not include AI, an admin panel, online ordering, M-Pesa payments or a database. The monthly service fee covers keeping your site online, hosting, small text and price updates, and help when you need it. The website can launch on a standard web address; if you want your own domain, you pay for it separately.",
  },
  {
    id: "payments",
    question: "How do payments work?",
    answer:
      "We keep it straightforward: 50% deposit to kick off design and engineering, and the remaining 50% on live launch once you have tested everything. For the Starter Website, that is KSh 10,000 to start and KSh 10,000 on launch, plus the separate KSh 2,000 monthly service fee. Both M-Pesa and bank transfer are accepted.",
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
      "AI usage is included in your monthly care retainer: KSh 10,000 – 15,000 / mo for Flagship Digital Presence (including the on-site AI assistant), KSh 25,000 – 45,000 / mo for the 24/7 AI Lead & Booking Engine, and KSh 50,000 – 85,000 / mo for Full Operations & Revenue Automation. We confirm your expected chat volume during the free audit, and high-volume teams can connect their own AI account.",
  },
  {
    id: "self-updates",
    question: "Can I update prices or products myself?",
    answer:
      "Starter Website includes small text and price updates in its KSh 2,000 monthly service. For packages that include an admin panel, you can update prices and products yourself. Depending on how your team prefers to work, we can wire a simple Admin panel or Google Sheet so you update prices and stock yourself, or we can handle all text, image, and price updates for you under Monthly Care.",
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
      "A warm, photo-led site for a Karen dining room, with reservations, takeaway & delivery ordering, and a live kitchen desk.",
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
      "A clean design for a regional advisory firm, with a KSh/USD project estimator, a client portal and a customer records desk.",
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
      "A Gigiri salon and spa with a treatment menu, memberships and online bookings, managed from a live bookings desk.",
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
      "Online shop with studio product photography, a live shopping bag with Nairobi courier zones, M-Pesa checkout, and order tracking.",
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
      "Property developer site with a filterable listings portfolio, KSh mortgage calculator, and private viewing scheduler.",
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
      "Calm clinic site with Kenyan insurance guidance, KSh treatment pricing, and online appointment booking.",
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
      "Safari operator site with an interactive map of Kenya, instant itinerary quotes, and expedition booking.",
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
      "Custom-branded industry website adapted from our flagship templates",
      "Mobile-first booking or ordering flow",
      "Private admin dashboard for your team",
      "On-site AI assistant for visitor questions",
      "Hosting & monthly updates",
    ],
    bestFor:
      "Restaurants, salons, clinics, farms, and SMEs upgrading their digital presence.",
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
      "WhatsApp & Instagram AI assistant answering FAQs 24/7",
      "Qualifies leads, books appointments, or takes orders",
      "Every enquiry saved to your customer records",
      "Instant owner alerts on new leads & bookings",
      "Automatic follow-up on unbooked quotes after 24–48 hours",
    ],
    bestFor:
      "Clinics, real estate agencies, safari operators, salons, and online shops losing customers to slow WhatsApp replies.",
    cta: "Book a free audit",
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
      "Invoices and receipts copied automatically into spreadsheets or accounting tools",
      "M-Pesa confirmation workflows",
      "Daily and weekly owner revenue summaries",
      "Private internal AI assistant trained on your pricing and procedures",
    ],
    bestFor:
      "Multi-branch clinics, property developers, corporate SMEs, and high-ticket safari firms.",
    cta: "Start a project",
    selectOption:
      "Full Operations & Revenue Automation (Setup KSh 150,000 – 300,000+)",
    goals:
      "I'd like to discuss the Full Operations & Revenue Automation package for my business.",
  },
];
