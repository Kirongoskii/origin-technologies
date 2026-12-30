import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { CONTACT } from "@/data/site";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  accent: string;
  intro: React.ReactNode;
  updated: string;
  sections: LegalSection[];
  sibling: { href: string; label: string };
}

export function LegalPage({
  eyebrow,
  title,
  accent,
  intro,
  updated,
  sections,
  sibling,
}: LegalPageProps) {
  return (
    <div id="top" className="min-h-screen bg-[#020203] text-white">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <header className="border-b border-white/[0.12] art-section art-narcissus">
          <div className="mx-auto max-w-[1240px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[12px] text-white/55 font-medium">
              <span>{eyebrow}</span>
              <span>Last updated · {updated}</span>
            </div>
            <div className="anim-rule h-px w-full bg-white/20" />
            <h1 className="anim-mask-1 mt-8 max-w-[860px] text-[38px] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-[52px] lg:text-[60px]">
              {title}{" "}
              {accent}
            </h1>
            <div className="anim-mask-2 mt-6 max-w-[680px] text-[15px] leading-[1.7] text-white sm:text-[16px]">
              {intro}
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-14">
          <nav
            aria-label="On this page"
            className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
          >
            <p className="font-mono text-[12px] text-white/55 font-medium">
              On this page
            </p>
            <ol className="mt-4 divide-y divide-white/[0.12] border-y border-white/[0.12]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex min-h-[40px] items-baseline gap-3 py-2 text-[13.5px] text-white transition-colors hover:text-white/80"
                  >
                    <span className="font-mono text-[12px] text-white/55">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12.5px] font-medium">
              <Link
                href={sibling.href}
                className="text-white/80 underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
              >
                {sibling.label} →
              </Link>
              <Link
                href="/"
                className="text-white/55 underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                Back to studio
              </Link>
            </div>
          </nav>

          <div className="lg:col-span-8">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="scroll-mt-24 border-t border-white/[0.12] py-8 first:border-t-0 first:pt-0 sm:py-10"
              >
                <p className="font-mono text-[12px] text-white/55 font-medium">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2
                  id={`${s.id}-title`}
                  className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[28px]"
                >
                  {s.title}
                </h2>
                <div className="legal-prose mt-4 space-y-4 text-[15px] leading-[1.75] text-white">
                  {s.body}
                </div>
              </section>
            ))}

            <aside className="glass-panel mt-6 p-6 sm:p-7">
              <p className="font-mono text-[12px] text-white/55 font-medium">
                Note on legal review
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-white">
                This page is a practical commercial notice drafted as a starting
                point for {CONTACT.agencyName}. It is not formal legal advice.
                Before relying on it for regulated work or large contracts, have
                it reviewed by a qualified Kenyan advocate.
              </p>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalContactBlock() {
  return (
    <dl className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr]">
        <dt className="font-mono text-[12px] text-white/55 sm:pt-1 font-medium">
          Data controller
        </dt>
        <dd>{CONTACT.agencyName}, Nairobi, Kenya</dd>
      </div>
      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr]">
        <dt className="font-mono text-[12px] text-white/55 sm:pt-1 font-medium">
          Email
        </dt>
        <dd>
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-mono text-[14px] underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
          >
            {CONTACT.email}
          </a>
        </dd>
      </div>
      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr]">
        <dt className="font-mono text-[12px] text-white/55 sm:pt-1 font-medium">
          WhatsApp
        </dt>
        <dd>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[14px] underline decoration-white/30 underline-offset-4 hover:decoration-white/30"
          >
            {CONTACT.whatsappDisplay}
          </a>
        </dd>
      </div>
    </dl>
  );
}
