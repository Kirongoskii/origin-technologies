export type PlaybookIndustryId =
  | "clinics"
  | "real-estate"
  | "hospitality"
  | "safari"
  | "salons"
  | "ecommerce";

export interface AgentPlaybook {
  id: PlaybookIndustryId;
  index: string;
  industry: string;
  headline: string;
  channels: string;
  customerMessage: string;
  agentReply: string;
  systemActions: string[];
  handoffRule: string;
  digestEntry: string;
  demoName: string;
  demoUrl: string;
}

export const AI_PILLARS = [
  {
    index: "01",
    tag: "WhatsApp · Telegram",
    title: "Replies day and night",
    description:
      "Replies in seconds across English, Swahili, and Sheng—answering pricing, availability, and location questions while finding serious buyers and taking down their booking details.",
  },
  {
    index: "02",
    tag: "19:00 EAT Daily",
    title: "An evening summary at 7:00 PM",
    description:
      "No more scrolling through 140 WhatsApp messages at night. Every evening at 7:00 PM EAT, your assistant sends a short summary of new enquiries, confirmed bookings, pending follow-ups, and the value of open deals.",
  },
  {
    index: "03",
    tag: "Only Your Real Prices",
    title: "Uses only your prices and rules",
    description:
      "It answers from your own price list, service times, delivery zones and rules for when to call your team. Built specifically for how Nairobi clinics, restaurants, developers, and shops actually operate.",
  },
  {
    index: "04",
    tag: "Your data stays yours",
    title: "Private & Fully in Your Control",
    description:
      "Every business gets its own private, dedicated setup for its AI assistant, backed by your own secure database, and your team can step in and take over the chat whenever needed.",
  },
];

export const AGENT_PLAYBOOKS: AgentPlaybook[] = [
  {
    id: "clinics",
    index: "01",
    industry: "Clinics & Dental",
    headline: "Insurance checks and appointment booking without a busy front desk",
    channels: "WhatsApp Business · Website chat",
    customerMessage:
      "Habari, do you accept Jubilee insurance for dental cleaning and do you have a slot tomorrow afternoon?",
    agentReply:
      "Habari! Yes, we accept Jubilee Dental cover. Standard scaling & polishing is KSh 6,500 (or covered under your card limit). Tomorrow we have 2:30 PM and 4:15 PM open at our Lavington clinic. Which slot works for you, and may I note your full name to reserve it?",
    systemActions: [
      "Checks live practitioner availability & clinic schedule",
      "Logs patient name, phone, insurer & preferred slot in your database",
      "Sends 24h & 2h pre-appointment WhatsApp reminders automatically",
    ],
    handoffRule: "Symptoms, emergency pain or complicated bills go straight to the front desk.",
    digestEntry: "14 enquiries handled · 6 confirmed appointments · 2 insurance verifications queued",
    demoName: "Lavington Dental & Medical",
    demoUrl: "https://clinic-template-origin-technologies1.vercel.app",
  },
  {
    id: "real-estate",
    index: "02",
    industry: "Real Estate",
    headline: "Check budgets, send floor plans and book viewings day and night",
    channels: "WhatsApp Business · Property Portal",
    customerMessage:
      "Interested in the 2-bedroom units in Kilimani. What is the cash price and payment plan?",
    agentReply:
      "Thank you for reaching out. Our Kilimani 2-bedroom residences start at KSh 11.8M cash, or 20% deposit with balance spread across 18 months during construction. I can share the brochure PDF now—would you prefer a private site viewing this Thursday at 11:00 AM or Saturday at 2:00 PM?",
    systemActions: [
      "Notes the unit type, budget and whether they are buying or investing",
      "Adds the viewing to your sales calendar and customer database",
      "Follows up after 48 hours if the brochure gets no reply",
    ],
    handoffRule: "Negotiation requests, diaspora financing, or bulk unit offers go straight to your senior agent.",
    digestEntry: "9 property leads qualified · 4 weekend viewings booked · 3 brochures sent",
    demoName: "Kibo Residences",
    demoUrl: "https://real-estate-template-origin-technologies1.vercel.app",
  },
  {
    id: "hospitality",
    index: "03",
    industry: "Hospitality & Dining",
    headline: "Table bookings, private dining enquiries and takeaway orders",
    channels: "WhatsApp Business · Instagram / Web",
    customerMessage:
      "Hey, can we book a garden table for 8 people this Saturday around 7pm? Any vegetarian options?",
    agentReply:
      "We would love to host your group this Saturday at 7:00 PM in our Karen garden dining room. Our chef offers wood-fired seasonal vegetable plates, Swahili coconut curry, and custom tasting menus. Shall I confirm the table for 8 under your name and note any dietary allergies?",
    systemActions: [
      "Saves party size, seating and dietary notes to your staff dashboard",
      "Sends instant confirmation + location pin to the guest",
      "Alerts kitchen & floor manager via Gmail/WhatsApp for groups of 6+",
    ],
    handoffRule: "Private buyouts, corporate events, or special wine pairings go to the venue manager.",
    digestEntry: "22 table requests · 18 confirmed covers · 1 private dining request for you",
    demoName: "Karura Table",
    demoUrl: "https://restaurant-template-origin-technologies1.vercel.app",
  },
  {
    id: "safari",
    index: "04",
    industry: "Safari & Travel",
    headline: "Quick trip planning for guests in any time zone",
    channels: "WhatsApp · Website chat · Email",
    customerMessage:
      "Hi, we are 4 adults flying into Nairobi in August for 5 days—interested in Maasai Mara and Amboseli.",
    agentReply:
      "Welcome! August is peak Great Migration season in the Mara. A 5-day private circuit (3 nights Mara + 2 nights Amboseli) works best via Wilson Airport flights or 4x4 Land Cruiser. Do you prefer luxury tented camps or mid-range lodges, and are your exact arrival dates set?",
    systemActions: [
      "Takes down guest numbers, dates, accommodation and flight needs",
      "Saves the trip details to your database and Google Sheets",
      "Notifies safari consultant immediately with all the details",
    ],
    handoffRule: "Custom multi-park quotes and deposit links are finalized by your travel consultant.",
    digestEntry: "6 international enquiries overnight · 4 full itinerary briefs ready for quoting",
    demoName: "Mara & Rift Expeditions",
    demoUrl: "https://safari-travel-template-origin-technologies1.vercel.app",
  },
  {
    id: "salons",
    index: "05",
    industry: "Salons & Spas",
    headline: "Stylist bookings and fewer no-shows",
    channels: "WhatsApp Business · Website",
    customerMessage:
      "Hi, how much is knotless braids medium size and can I come Friday morning?",
    agentReply:
      "Hi! Medium waist-length knotless braids are KSh 4,500 (approx. 3.5 hours, hair included). On Friday morning we have 9:00 AM and 10:30 AM available with our senior braiders. Would you like me to lock in 9:00 AM and send your booking summary?",
    systemActions: [
      "Books service duration & assigns available stylist slot",
      "Logs booking in your database & sends deposit/prep instructions",
      "Sends automatic evening-before confirmation to cut no-shows",
    ],
    handoffRule: "Bridal party packages or custom colour consultations go to the salon manager.",
    digestEntry: "19 service enquiries · 11 appointments booked · 0 missed evening messages",
    demoName: "Sora Sanctuary Nairobi",
    demoUrl: "https://salon-spa-template.vercel.app",
  },
  {
    id: "ecommerce",
    index: "06",
    industry: "E-Commerce & Retail",
    headline: "Stock checks, delivery prices and order updates",
    channels: "WhatsApp Business · Storefront",
    customerMessage:
      "Is the weekender leather bag in stock and how much is delivery to Westlands?",
    agentReply:
      "Yes, the hand-stitched Weekender Tote in Espresso is in stock at KSh 14,500. Same-day rider delivery to Westlands is KSh 350 (free for orders above KSh 15,000). Would you like me to reserve one for you and share the checkout link or M-Pesa order instructions?",
    systemActions: [
      "Checks current stock and the delivery price for their area",
      "Creates order record in your database & sends an order tracking code",
      "Alerts your delivery team once payment is confirmed",
    ],
    handoffRule: "Wholesale bulk orders, returns, or custom monograms go to your team.",
    digestEntry: "31 product queries · 9 orders captured · 12 order status checks answered",
    demoName: "Kora Studio Nairobi",
    demoUrl: "https://ecommerce-template-origin-technologies1.vercel.app",
  },
];

export type WorkflowCategory =
  | "All"
  | "New Enquiries"
  | "Follow-Up"
  | "Orders & Finance"
  | "Customer Messages";

export interface WorkflowStage {
  step: string;
  role: string;
  label: string;
}

export interface AutomationWorkflow {
  id: string;
  index: string;
  category: Exclude<WorkflowCategory, "All">;
  title: string;
  subtitle: string;
  description: string;
  stages: [WorkflowStage, WorkflowStage, WorkflowStage, WorkflowStage];
  outcomes: string[];
  stack: string[];
}

export const WORKFLOW_CATEGORIES: WorkflowCategory[] = [
  "All",
  "New Enquiries",
  "Follow-Up",
  "Orders & Finance",
  "Customer Messages",
];

export const AUTOMATION_WORKFLOWS: AutomationWorkflow[] = [
  {
    id: "lead-booking-intake",
    index: "01",
    category: "New Enquiries",
    title: "Every new enquiry saved straight away",
    subtitle: "Zero unlogged enquiries between your website and WhatsApp",
    description:
      "Every form submission or WhatsApp booking request is checked for duplicates, saved to your customer database and sent to you within seconds—while the customer receives an immediate confirmation.",
    stages: [
      { step: "01", role: "Starts", label: "Web Form / WhatsApp" },
      { step: "02", role: "Handles", label: "Sort and remove duplicates" },
      { step: "03", role: "Database", label: "Database + Sheets" },
      { step: "04", role: "Alert", label: "Gmail or WhatsApp alert" },
    ],
    outcomes: [
      "Under-10-second response to every new enquiry",
      "A tidy record of where each customer came from, what they want and their budget",
      "Zero manual copying from chat threads into spreadsheets",
    ],
    stack: ["Automated Workflow", "Customer Database", "Gmail", "WhatsApp"],
  },
  {
    id: "followup-noshow-recovery",
    index: "02",
    category: "Follow-Up",
    title: "Follow-ups and appointment reminders",
    subtitle: "Bring back quiet quotes and keep appointments filled",
    description:
      "Unanswered quotes get a polite follow-up after 24 and 72 hours, and customers are reminded before clinic, salon or viewing appointments.",
    stages: [
      { step: "01", role: "Starts", label: "Quiet quote or upcoming visit" },
      { step: "02", role: "Handles", label: "Personal follow-up" },
      { step: "03", role: "Customer Records", label: "Update customer status" },
      { step: "04", role: "Alert", label: "Client Reminder" },
    ],
    outcomes: [
      "Polite bilingual follow-ups without manual chasing",
      "Confirmed or rescheduled appointments before staff wait idle",
      "Quiet quotes listed in your 7:00 PM summary",
    ],
    stack: ["Scheduled Follow-Ups", "AI Employee", "Customer Database", "WhatsApp"],
  },
  {
    id: "invoice-receipt-orders",
    index: "03",
    category: "Orders & Finance",
    title: "Orders, invoices and receipts",
    subtitle: "Track orders and match payments without manual entry",
    description:
      "Orders and M-Pesa confirmations go straight into your records. Receipt details are added to Google Sheets or your accounting records, and each customer can check their order status online.",
    stages: [
      { step: "01", role: "Starts", label: "Order or M-Pesa payment" },
      { step: "02", role: "Handles", label: "Read & Check Details" },
      { step: "03", role: "Records", label: "Database & Sheets" },
      { step: "04", role: "Action", label: "Dispatch and order tracking" },
    ],
    outcomes: [
      "Every order gets a live status code customers can check themselves",
      "Daily delivery run sheets compiled automatically",
      "Cleaner receipt and invoice records for month-end reconciliation",
    ],
    stack: ["Automated Workflow", "Customer Database", "Google Sheets", "M-Pesa-Ready Flows"],
  },
  {
    id: "multichannel-inbox-crm",
    index: "04",
    category: "Customer Messages",
    title: "All customer messages in one place",
    subtitle: "One private dashboard for website, WhatsApp and email",
    description:
      "Stop losing messages across personal phones and shared inboxes. Enquiries from your site, WhatsApp and Gmail are sorted by what the customer wants, saved in one private dashboard and passed to the right person.",
    stages: [
      { step: "01", role: "Starts", label: "Website, WhatsApp or email" },
      { step: "02", role: "Handles", label: "Sort by need and urgency" },
      { step: "03", role: "Saves", label: "Private dashboard" },
      { step: "04", role: "Alert", label: "Urgent alert to you" },
    ],
    outcomes: [
      "Every customer conversation and its status in one place",
      "Urgent or wholesale requests sent to you immediately",
      "Full visibility for owners even when away from the desk",
    ],
    stack: ["Automated Workflow", "Customer Database", "Private Staff Dashboard", "Gmail Alerts"],
  },
];

export const ROLLOUT_STEPS = [
  {
    index: "01",
    duration: "Days 1–2",
    title: "Review and plan",
    description:
      "We inspect your current website, WhatsApp flow, and manual handoffs, then agree what the assistant will say, which workflows to set up and the KSh price before any building begins.",
  },
  {
    index: "02",
    duration: "Days 3–10",
    title: "Private Build & Testing",
    description:
      "We set up your AI employee on a private server, connect your customer database, Google Sheets, and Gmail alerts, and test it with real English and Swahili customer conversations.",
  },
  {
    index: "03",
    duration: "Days 11–14",
    title: "Live Launch & Monthly Care",
    description:
      "We switch it on, show your team the dashboard and how to take over a chat, check your 7:00 PM summary, and keep everything running each month.",
  },
];

export const AUTOMATION_MARQUEE_ITEMS = [
  "24/7 Managed AI Employee",
  "Automated Business Workflows",
  "WhatsApp Business & Telegram",
  "English · Swahili · Sheng",
  "7:00 PM EAT Owner Digest",
  "Private, Dedicated Setup",
  "Your Own Customer Database",
  "Kenya Data Protection Care",
];
