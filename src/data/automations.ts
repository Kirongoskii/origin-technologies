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
    title: "24/7 Bilingual AI Employee",
    description:
      "Replies in seconds across English, Swahili, and Sheng—answering pricing, availability, and location questions while qualifying serious buyers and capturing structured booking details.",
  },
  {
    index: "02",
    tag: "19:00 EAT Daily",
    title: "7:00 PM EAT Owner Digest",
    description:
      "No more scrolling through 140 WhatsApp messages at night. Every evening at 7:00 PM EAT, your agent sends a crisp summary of new leads, confirmed bookings, pending follow-ups, and the value of open deals.",
  },
  {
    index: "03",
    tag: "Only Your Real Prices",
    title: "Industry-Tuned Playbooks",
    description:
      "Grounded strictly in your live price sheet, service durations, delivery zones, and escalation rules. Built specifically for how Nairobi clinics, restaurants, developers, and shops actually operate.",
  },
  {
    index: "04",
    tag: "Kenya DPA Hygiene",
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
    headline: "Triage, insurance checks & slot booking without front-desk bottlenecks",
    channels: "WhatsApp Business · Website Concierge",
    customerMessage:
      "Habari, do you accept Jubilee insurance for dental cleaning and do you have a slot tomorrow afternoon?",
    agentReply:
      "Habari! Yes, we accept Jubilee Dental cover. Standard scaling & polishing is KSh 6,500 (or covered under your card limit). Tomorrow we have 2:30 PM and 4:15 PM open at our Lavington clinic. Which slot works for you, and may I note your full name to reserve it?",
    systemActions: [
      "Checks live practitioner availability & clinic schedule",
      "Logs patient name, phone, insurer & preferred slot in your database",
      "Sends 24h & 2h pre-appointment WhatsApp reminders automatically",
    ],
    handoffRule: "Clinical symptoms, emergency pain, or complex billing escalate immediately to the front desk.",
    digestEntry: "14 enquiries handled · 6 confirmed appointments · 2 insurance verifications queued",
    demoName: "Lavington Dental & Medical",
    demoUrl: "https://clinic-template-origin-technologies1.vercel.app",
  },
  {
    id: "real-estate",
    index: "02",
    industry: "Real Estate",
    headline: "Qualify budgets, send floor plans & book site viewings 24/7",
    channels: "WhatsApp Business · Property Portal",
    customerMessage:
      "Interested in the 2-bedroom units in Kilimani. What is the cash price and payment plan?",
    agentReply:
      "Thank you for reaching out. Our Kilimani 2-bedroom residences start at KSh 11.8M cash, or 20% deposit with balance spread across 18 months during construction. I can share the brochure PDF now—would you prefer a private site viewing this Thursday at 11:00 AM or Saturday at 2:00 PM?",
    systemActions: [
      "Tags lead by unit type, budget tier & buyer/investor intent",
      "Syncs viewing slot to sales calendar & customer database",
      "Triggers automated 48-hour follow-up if brochure goes unanswered",
    ],
    handoffRule: "Negotiation requests, diaspora financing, or bulk unit offers route directly to the senior agent.",
    digestEntry: "9 property leads qualified · 4 weekend viewings booked · 3 brochures sent",
    demoName: "Kibo Residences",
    demoUrl: "https://real-estate-template-origin-technologies1.vercel.app",
  },
  {
    id: "hospitality",
    index: "03",
    industry: "Hospitality & Dining",
    headline: "Table reservations, private dining enquiries & takeaway capture",
    channels: "WhatsApp Business · Instagram / Web",
    customerMessage:
      "Hey, can we book a garden table for 8 people this Saturday around 7pm? Any vegetarian options?",
    agentReply:
      "We would love to host your group this Saturday at 7:00 PM in our Karen garden dining room. Our chef offers wood-fired seasonal vegetable plates, Swahili coconut curry, and custom tasting menus. Shall I confirm the table for 8 under your name and note any dietary allergies?",
    systemActions: [
      "Records party size, seating zone & dietary notes in ops desk",
      "Sends instant confirmation + location pin to the guest",
      "Alerts kitchen & floor manager via Gmail/WhatsApp for groups of 6+",
    ],
    handoffRule: "Private buyouts, corporate events, or special wine pairings escalate to the venue manager.",
    digestEntry: "22 table requests · 18 confirmed covers · 1 private dining brief escalated",
    demoName: "Karura Table",
    demoUrl: "https://restaurant-template-origin-technologies1.vercel.app",
  },
  {
    id: "safari",
    index: "04",
    industry: "Safari & Travel",
    headline: "Instant multi-timezone itinerary scoping for international & local guests",
    channels: "WhatsApp · Website Concierge · Email",
    customerMessage:
      "Hi, we are 4 adults flying into Nairobi in August for 5 days—interested in Maasai Mara and Amboseli.",
    agentReply:
      "Welcome! August is peak Great Migration season in the Mara. A 5-day private circuit (3 nights Mara + 2 nights Amboseli) works best via Wilson Airport flights or 4x4 Land Cruiser. Do you prefer luxury tented camps or mid-range lodges, and are your exact arrival dates set?",
    systemActions: [
      "Captures guest count, travel dates, accommodation tier & flight needs",
      "Creates structured itinerary brief in your database & Google Sheets",
      "Notifies safari consultant immediately with complete lead dossier",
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
    headline: "Service duration matching, stylist booking & no-show reduction",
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
    handoffRule: "Bridal party packages or custom colour consultations route to the salon lead.",
    digestEntry: "19 service enquiries · 11 appointments booked · 0 missed evening messages",
    demoName: "Sora Sanctuary Nairobi",
    demoUrl: "https://salon-spa-template.vercel.app",
  },
  {
    id: "ecommerce",
    index: "06",
    industry: "E-Commerce & Retail",
    headline: "Stock checks, delivery zone quoting & order status lookup",
    channels: "WhatsApp Business · Storefront",
    customerMessage:
      "Is the weekender leather bag in stock and how much is delivery to Westlands?",
    agentReply:
      "Yes, the hand-stitched Weekender Tote in Espresso is in stock at KSh 14,500. Same-day rider delivery to Westlands is KSh 350 (free for orders above KSh 15,000). Would you like me to reserve one for you and share the checkout link or M-Pesa order instructions?",
    systemActions: [
      "Checks live SKU stock & Nairobi delivery zone tariff",
      "Creates order record in your database & returns /orders tracking code",
      "Triggers dispatch alert to fulfilment team once payment confirms",
    ],
    handoffRule: "Wholesale bulk orders, returns, or custom monograms escalate to store operations.",
    digestEntry: "31 product queries · 9 orders captured · 12 automated /orders status lookups",
    demoName: "Kora Studio Nairobi",
    demoUrl: "https://ecommerce-template-origin-technologies1.vercel.app",
  },
];

export type WorkflowCategory =
  | "All"
  | "Lead Intake"
  | "Follow-Up"
  | "Orders & Finance"
  | "Inbox & CRM";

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
  "Lead Intake",
  "Follow-Up",
  "Orders & Finance",
  "Inbox & CRM",
];

export const AUTOMATION_WORKFLOWS: AutomationWorkflow[] = [
  {
    id: "lead-booking-intake",
    index: "01",
    category: "Lead Intake",
    title: "Instant Lead & Booking Intake",
    subtitle: "Zero unlogged enquiries between your website and WhatsApp",
    description:
      "Every form submission or WhatsApp booking request is validated, checked for duplicates, saved directly to your customer database, and routed to the owner within seconds—while the customer receives an immediate confirmation.",
    stages: [
      { step: "01", role: "Trigger", label: "Web Form / WhatsApp" },
      { step: "02", role: "Process / AI", label: "Qualify & Remove Duplicates" },
      { step: "03", role: "Database", label: "Database + Sheets" },
      { step: "04", role: "Alert", label: "Gmail / WhatsApp Ping" },
    ],
    outcomes: [
      "Under-10-second response to every new enquiry",
      "Clean structured lead record with source, service & budget",
      "Zero manual copying from chat threads into spreadsheets",
    ],
    stack: ["Automated Workflow", "Customer Database", "Gmail", "WhatsApp"],
  },
  {
    id: "followup-noshow-recovery",
    index: "02",
    category: "Follow-Up",
    title: "Automated Follow-Up & No-Show Recovery",
    subtitle: "Recover cold quotes and protect booked calendar slots",
    description:
      "Scheduled checks watch for unanswered quotes at 24h and 72h, sending polite, context-aware nudges—and automatically dispatch pre-visit reminders before clinic, salon, or property viewing slots.",
    stages: [
      { step: "01", role: "Trigger", label: "24h / 72h Slot Check" },
      { step: "02", role: "Process / AI", label: "Contextual Nudge" },
      { step: "03", role: "Customer Records", label: "Update Lead Stage" },
      { step: "04", role: "Alert", label: "Client Reminder" },
    ],
    outcomes: [
      "Polite bilingual follow-ups without manual chasing",
      "Confirmed or rescheduled appointments before staff wait idle",
      "Stale opportunities flagged in your 7:00 PM EAT digest",
    ],
    stack: ["Scheduled Follow-Ups", "AI Employee", "Customer Database", "WhatsApp"],
  },
  {
    id: "invoice-receipt-orders",
    index: "03",
    category: "Orders & Finance",
    title: "Invoice, Receipt & Order Operations",
    subtitle: "Structured order tracking and payment reconciliation",
    description:
      "Connect checkout orders and M-Pesa/payment confirmations directly to your fulfilment records—pulling receipt details into organised Google Sheets or accounting records and updating each customer's self-serve /orders tracker.",
    stages: [
      { step: "01", role: "Trigger", label: "Order / M-Pesa Event" },
      { step: "02", role: "Process / AI", label: "Read & Check Details" },
      { step: "03", role: "Records", label: "Database & Sheets" },
      { step: "04", role: "Action", label: "Dispatch & /orders" },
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
    category: "Inbox & CRM",
    title: "Multi-Channel Inbox & CRM Routing",
    subtitle: "One private /admin console across website, WhatsApp & email",
    description:
      "Stop losing messages across personal phones and shared inboxes. Incoming enquiries from your site, WhatsApp, and Gmail are tagged by intent, logged into one protected /admin desk, and routed to the right team member.",
    stages: [
      { step: "01", role: "Trigger", label: "Web · WA · Email" },
      { step: "02", role: "Process / AI", label: "Intent & Priority Tag" },
      { step: "03", role: "Console", label: "Private /admin Desk" },
      { step: "04", role: "Alert", label: "Owner Escalation" },
    ],
    outcomes: [
      "Single source of truth for all customer conversations & statuses",
      "Urgent VIP or wholesale requests escalated immediately",
      "Full visibility for owners even when away from the desk",
    ],
    stack: ["Automated Workflow", "Customer Database", "Private Staff Dashboard", "Gmail Alerts"],
  },
];

export const ROLLOUT_STEPS = [
  {
    index: "01",
    duration: "Days 1–2",
    title: "Audit & Workflow Map",
    description:
      "We inspect your current website, WhatsApp flow, and manual handoffs, then map the exact AI playbook, automated workflows, and KSh scope before any building begins.",
  },
  {
    index: "02",
    duration: "Days 3–10",
    title: "Private Build & Testing",
    description:
      "We set up your AI employee on a private server, connect your customer database, Google Sheets, and Gmail alerts, and stress-test real English and Swahili buyer conversations.",
  },
  {
    index: "03",
    duration: "Days 11–14",
    title: "Live Launch & Monthly Care",
    description:
      "We cut over to live traffic, walk your team through the staff dashboard and human handoff controls, verify your 7:00 PM EAT digest, and keep everything tuned monthly.",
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
