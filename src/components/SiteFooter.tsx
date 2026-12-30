import Link from "next/link";
import { CONTACT, FLAGSHIP_DEMOS } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#020203] py-14 text-white art-section art-waves">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.12] pb-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[12px] font-semibold text-white">
                O
              </span>
              <span className="text-[14px] font-semibold tracking-[-0.015em]">
                {CONTACT.agencyName}
              </span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.65] text-white/85">
              A Nairobi studio building websites, workflows and AI assistants
              for Kenyan businesses.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12.5px] text-white/85 font-medium">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <Link
                href="/automations"
                className="text-white/80 transition-colors hover:text-white"
              >
                Automations
              </Link>
              <Link
                href="/#packages"
                className="transition-colors hover:text-white"
              >
                Pricing
              </Link>
              <Link
                href="/#brief"
                className="transition-colors hover:text-white"
              >
                Free audit
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="font-mono text-[12px] text-white/50 font-medium">
              Live demos
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-[13px] text-white/85 sm:grid-cols-2">
              {FLAGSHIP_DEMOS.map((demo) => (
                <li key={demo.id} className="flex gap-2">
                  <a
                    href={demo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {demo.name}&nbsp;↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[12px] text-white/50 font-medium">
              Contact
            </p>
            <ul className="mt-3 space-y-2 font-mono text-[13px] text-white/85">
              <li>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp: {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="text-white/50">Nairobi, Kenya (EAT)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[12px] text-white/85 sm:flex-row sm:items-center">
          <p>© 2026 Origin Technologies. All rights reserved.</p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-5 gap-y-1"
          >
            <Link
              href="/privacy"
              className="inline-flex min-h-[32px] items-center underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[32px] items-center underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Terms of Service
            </Link>
          </nav>
          <p className="font-mono">
            Built in Nairobi · Websites · Customer Databases · Workflows · AI Employees
          </p>
        </div>
      </div>
    </footer>
  );
}
