import Link from "next/link";
import { CONTACT, FLAGSHIP_DEMOS } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#272B33] bg-[#111315] py-14 text-[#F7F6F2]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#272B33] pb-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center border border-[#F7F6F2] text-[11px] font-semibold text-[#F7F6F2]">
                O
              </span>
              <span className="text-[14px] font-semibold tracking-[-0.015em]">
                {CONTACT.agencyName}
              </span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.65] text-[#9BA3AE]">
              Nairobi digital systems studio engineering flagship websites,
              automated business workflows, and 24/7 Managed AI Employees for
              Kenyan businesses.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#C5C9D0]">
              <Link href="/" className="transition-colors hover:text-white">
                Studio
              </Link>
              <Link
                href="/automations"
                className="text-[#8FB5B0] transition-colors hover:text-white"
              >
                Automations
              </Link>
              <Link
                href="/#packages"
                className="transition-colors hover:text-white"
              >
                Packages
              </Link>
              <Link
                href="/#brief"
                className="transition-colors hover:text-white"
              >
                Free Audit
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7F8794]">
              Live Flagship Demos (08)
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-[13px] text-[#C5C9D0] sm:grid-cols-2">
              {FLAGSHIP_DEMOS.map((demo) => (
                <li key={demo.id} className="flex gap-2">
                  <span className="pt-[3px] font-mono text-[10.5px] text-[#7F8794]">
                    {demo.index}
                  </span>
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
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7F8794]">
              Contact Nairobi Studio
            </p>
            <ul className="mt-3 space-y-2 font-mono text-[13px] text-[#C5C9D0]">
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
              <li className="text-[#7F8794]">Nairobi, Kenya (EAT)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[12px] text-[#9BA3AE] sm:flex-row sm:items-center">
          <p>© 2026 Origin Technologies. All rights reserved.</p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-5 gap-y-1"
          >
            <Link
              href="/privacy"
              className="inline-flex min-h-[32px] items-center underline decoration-[#3A404A] underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[32px] items-center underline decoration-[#3A404A] underline-offset-4 transition-colors hover:text-white hover:decoration-white"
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
