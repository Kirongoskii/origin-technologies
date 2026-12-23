import type { Metadata } from "next";
import { AutomationsPage } from "@/components/AutomationsPage";

export const metadata: Metadata = {
  title: "Business Automations & Managed AI Agents — Origin Technologies | Nairobi",
  description:
    "24/7 bilingual WhatsApp & Telegram AI Employees (Hermes Agent in isolated Docker containers) and production n8n business workflows built for Kenyan SMEs.",
  openGraph: {
    title: "Business Automations & Managed AI Agents — Origin Technologies",
    description:
      "Isolated Managed AI Employees and production n8n automation pipelines built for Nairobi businesses.",
    type: "website",
    locale: "en_KE",
  },
};

export default function AutomationsRoute() {
  return <AutomationsPage />;
}
