import type { Metadata } from "next";
import { AutomationsPage } from "@/components/AutomationsPage";

export const metadata: Metadata = {
  title: "Business Automations & Managed AI Agents — Origin Technologies | Nairobi",
  description:
    "24/7 bilingual WhatsApp & Telegram AI employees on a private, dedicated setup, plus automated business workflows built for Kenyan SMEs.",
  openGraph: {
    title: "Business Automations & Managed AI Agents — Origin Technologies",
    description:
      "Private managed AI employees and automated business workflows built for Nairobi businesses.",
    type: "website",
    locale: "en_KE",
  },
};

export default function AutomationsRoute() {
  return <AutomationsPage />;
}
