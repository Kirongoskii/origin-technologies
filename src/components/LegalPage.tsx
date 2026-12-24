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
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#111315]">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <header className="border-b border-[#DDD9CE]">
          <div className="mx-auto max-w-[1240px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
              <span>{eyebrow}</span>
              <span>Last updated · {updated}</span>
            </div>
            <div className="anim-rule h-px w-full bg-[#DDD9CE]" />
            <h1 className="anim-mask-1 mt-8 max-w-[860px] text-[38px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#111315] sm:text-[52px] lg:text-[60px]">
              {title}{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                {accent}
              </span>
            </h1>
            <div className="anim-mask-2 mt-6 max-w-[680px] text-[15px] leading-[1.7] text-[#454A54] sm:text-[16px]">
              {intro}
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-14">
          <nav
            aria-label="On this page"
            className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
              On this page
            </p>
            <ol className="mt-4 divide-y divide-[#E3DFD4] border-y border-[#E3DFD4]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex min-h-[40px] items-baseline gap-3 py-2 text-[13.5px] text-[#454A54] transition-colors hover:text-[#0F3D3E]"
                  >
                    <span className="font-mono text-[11px] text-[#535862]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.1em]">
              <Link
                href={sibling.href}
                className="text-[#0F3D3E] underline decoration-[#0F3D3E]/30 underline-offset-4 hover:decoration-[#0F3D3E]"
              >
                {sibling.label} →
              </Link>
              <Link
                href="/"
                className="text-[#535862] underline decoration-[#B5AFA0] underline-offset-4 hover:text-[#111315]"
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
                className="scroll-mt-24 border-t border-[#DDD9CE] py-8 first:border-t-0 first:pt-0 sm:py-10"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2
                  id={`${s.id}-title`}
                  className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#111315] sm:text-[28px]"
                >
                  {s.title}
                </h2>
                <div className="legal-prose mt-4 space-y-4 text-[15px] leading-[1.75] text-[#2B2F36]">
                  {s.body}
                </div>
              </section>
            ))}

            <aside className="mt-6 border border-[#DDD9CE] bg-[#EFECE4] p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
                Note on legal review
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-[#454A54]">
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
    <dl className="divide-y divide-[#E3DFD4] border-y border-[#E3DFD4]">
      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr]">
        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535862] sm:pt-1">
          Data controller
        </dt>
        <dd>{CONTACT.agencyName}, Nairobi, Kenya</dd>
      </div>
      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr]">
        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535862] sm:pt-1">
          Email
        </dt>
        <dd>
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-mono text-[14px] underline decoration-[#B5AFA0] underline-offset-4 hover:decoration-[#111315]"
          >
            {CONTACT.email}
          </a>
        </dd>
      </div>
      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr]">
        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#535862] sm:pt-1">
          WhatsApp
        </dt>
        <dd>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[14px] underline decoration-[#B5AFA0] underline-offset-4 hover:decoration-[#111315]"
          >
            {CONTACT.whatsappDisplay}
          </a>
        </dd>
      </div>
    </dl>
  );
}
