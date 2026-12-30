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
    title: "Reply while the customer is interested",
    description:
      "Answer price and availability questions and take bookings in English, Swahili and Sheng.",
  },
  {
    index: "02",
    tag: "19:00 EAT Daily",
    title: "Catch up without scrolling through chats",
    description:
      "Get new enquiries, bookings, follow-ups and open deals in one summary at 7:00 PM.",
  },
  {
    index: "03",
    tag: "Only Your Real Prices",
    title: "Quote the prices you set",
    description:
      "Customers get answers from your own prices, services and delivery areas.",
  },
  {
    index: "04",
    tag: "Your data stays yours",
    title: "Step in whenever you want",
    description:
      "Your assistant runs separately for your business. Your team can take over any chat.",
  },
];

export const AGENT_PLAYBOOKS: AgentPlaybook[] = [
  {
    id: "clinics",
    index: "01",
    industry: "Clinics & Dental",
    headline: "Insurance checks and appointments",
    channels: "WhatsApp Business · Website chat",
    customerMessage:
      "Habari, do you accept Jubilee insurance for dental cleaning and do you have a slot tomorrow afternoon?",
    agentReply:
      "Habari! Yes, we accept Jubilee Dental cover. Scaling and polishing is KSh 6,500 or may be covered by your insurance. Tomorrow at Lavington, 2:30 PM and 4:15 PM are available. Which time and name should I book?",
    systemActions: [
      "Check practitioner availability",
      "Save patient and appointment details",
      "Send reminders 24h and 2h before",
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
    headline: "Budgets, floor plans and viewings",
    channels: "WhatsApp Business · Property Portal",
    customerMessage:
      "Interested in the 2-bedroom units in Kilimani. What is the cash price and payment plan?",
    agentReply:
      "Our Kilimani 2-bedroom residences start at KSh 11.8M cash, or 20% deposit with the balance over 18 months during construction. Would you like the brochure and a viewing on Thursday at 11:00 AM or Saturday at 2:00 PM?",
    systemActions: [
      "Record unit, budget and buying plans",
      "Add viewing to calendar and customer records",
      "Follow up after 48 hours",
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
    headline: "Table bookings and takeaway orders",
    channels: "WhatsApp Business · Instagram / Web",
    customerMessage:
      "Hey, can we book a garden table for 8 people this Saturday around 7pm? Any vegetarian options?",
    agentReply:
      "Yes, our Karen garden dining room is available Saturday at 7:00 PM, and we have vegetarian dishes. Shall I confirm a table for 8? Any dietary allergies?",
    systemActions: [
      "Save party size, seating and dietary notes",
      "Send confirmation and location",
      "Alert staff for groups of 6+",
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
    headline: "Trip planning in any time zone",
    channels: "WhatsApp · Website chat · Email",
    customerMessage:
      "Hi, we are 4 adults flying into Nairobi in August for 5 days—interested in Maasai Mara and Amboseli.",
    agentReply:
      "Welcome! August is peak Great Migration season. A 5-day private trip could include 3 nights in the Mara and 2 in Amboseli. What are your dates and accommodation preferences?",
    systemActions: [
      "Record dates, guests, stays and flights",
      "Save trip to database and Google Sheets",
      "Notify your safari consultant",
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
    headline: "Stylist bookings and reminders",
    channels: "WhatsApp Business · Website",
    customerMessage:
      "Hi, how much is knotless braids medium size and can I come Friday morning?",
    agentReply:
      "Hi! Medium waist-length knotless braids are KSh 4,500, including hair (about 3.5 hours). Friday 9:00 AM and 10:30 AM are available. Shall I book 9:00 AM?",
    systemActions: [
      "Book the service and an available stylist",
      "Save booking and send preparation details",
      "Send confirmation the evening before",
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
      "Check stock and delivery price",
      "Create order and send tracking code",
      "Alert delivery team after payment",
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
    title: "Don't lose a new enquiry",
    subtitle: "Zero unlogged enquiries between your website and WhatsApp",
    description:
      "Customers get an immediate confirmation, while their enquiry is saved and sent to you.",
    stages: [
      { step: "01", role: "Starts", label: "Web Form / WhatsApp" },
      { step: "02", role: "Handles", label: "Sort and remove duplicates" },
      { step: "03", role: "Database", label: "Database + Sheets" },
      { step: "04", role: "Alert", label: "Gmail or WhatsApp alert" },
    ],
    outcomes: [
      "Response in under 10 seconds",
      "Customer source, needs and budget",
      "No manual copying into spreadsheets",
    ],
    stack: ["Automated Workflow", "Customer Database", "Gmail", "WhatsApp"],
  },
  {
    id: "followup-noshow-recovery",
    index: "02",
    category: "Follow-Up",
    title: "Follow up before quotes go cold",
    subtitle: "Bring back quiet quotes and keep appointments filled",
    description:
      "Send quote reminders after 24 and 72 hours, and remind customers about their appointments.",
    stages: [
      { step: "01", role: "Starts", label: "Quiet quote or upcoming visit" },
      { step: "02", role: "Handles", label: "Personal follow-up" },
      { step: "03", role: "Customer Records", label: "Update customer status" },
      { step: "04", role: "Alert", label: "Client Reminder" },
    ],
    outcomes: [
      "Automatic bilingual follow-ups",
      "Confirmed or rescheduled appointments",
      "Open quotes in your 7:00 PM summary",
    ],
    stack: ["Scheduled Follow-Ups", "AI Employee", "Customer Database", "WhatsApp"],
  },
  {
    id: "invoice-receipt-orders",
    index: "03",
    category: "Orders & Finance",
    title: "Spend less time matching payments",
    subtitle: "Track orders and match payments without manual entry",
    description:
      "Orders, M-Pesa payments and receipts go into your records without retyping.",
    stages: [
      { step: "01", role: "Starts", label: "Order or M-Pesa payment" },
      { step: "02", role: "Handles", label: "Read & Check Details" },
      { step: "03", role: "Records", label: "Database & Sheets" },
      { step: "04", role: "Action", label: "Dispatch and order tracking" },
    ],
    outcomes: [
      "Online tracking for every order",
      "Automatic daily delivery schedules",
      "Organised invoice and receipt records",
    ],
    stack: ["Automated Workflow", "Customer Database", "Google Sheets", "M-Pesa-Ready Flows"],
  },
  {
    id: "multichannel-inbox-crm",
    index: "04",
    category: "Customer Messages",
    title: "Keep customer chats from slipping through",
    subtitle: "One private dashboard for website, WhatsApp and email",
    description:
      "Bring website, WhatsApp and Gmail enquiries together and pass each one to the right person.",
    stages: [
      { step: "01", role: "Starts", label: "Website, WhatsApp or email" },
      { step: "02", role: "Handles", label: "Sort by need and urgency" },
      { step: "03", role: "Saves", label: "Private dashboard" },
      { step: "04", role: "Alert", label: "Urgent alert to you" },
    ],
    outcomes: [
      "All conversations and their status",
      "Immediate alerts for urgent requests",
      "Owner access from anywhere",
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
      "We review how you handle customers and agree the scope and price before building.",
  },
  {
    index: "02",
    duration: "Days 3–10",
    title: "Build and test",
    description:
      "We set up your assistant, connect your tools and test it with customer conversations.",
  },
  {
    index: "03",
    duration: "Days 11–14",
    title: "Launch and care",
    description:
      "Your team learns to use it and take over chats, then we keep it running each month.",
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
