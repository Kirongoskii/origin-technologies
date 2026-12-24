"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { CaseStudy } from "@/components/CaseStudy";
import { IndustryFastTrack } from "@/components/IndustryFastTrack";
import { WhyWebsiteSection } from "@/components/WhyWebsiteSection";
import { BeforeAfterJourney } from "@/components/BeforeAfterJourney";
import { PackagesSection } from "@/components/PackagesSection";
import { RevenueLeakCalculator } from "@/components/RevenueLeakCalculator";
import { ComparisonMatrix } from "@/components/ComparisonMatrix";
import { FaqSection } from "@/components/FaqSection";
import { BriefForm } from "@/components/BriefForm";
import { SiteFooter } from "@/components/SiteFooter";
import {
  CAPABILITIES,
  INDUSTRIES,
  MARQUEE_ITEMS,
  PACKAGE_SELECT_OPTIONS,
  PROCESS_STEPS,
} from "@/data/site";

const HERO_PREVIEWS = [
  {
    name: "Kora Studio",
    image: "/previews/kora-studio-hero.webp",
    alt: "Kora Studio Nairobi e-commerce flagship preview",
    url: "https://ecommerce-template-origin-technologies1.vercel.app",
  },
  {
    name: "Kibo Residences",
    image: "/previews/kibo-residences-hero.webp",
    alt: "Kibo Residences real estate flagship preview",
    url: "https://real-estate-template-origin-technologies1.vercel.app",
  },
  {
    name: "Lavington Dental",
    image: "/previews/lavington-clinic-hero.webp",
    alt: "Lavington Dental & Medical clinic flagship preview",
    url: "https://clinic-template-origin-technologies1.vercel.app",
  },
];

const PACKAGE_QUERY_MAP: Record<string, { option: string; goals: string }> = {
  flagship: {
    option: PACKAGE_SELECT_OPTIONS[0],
    goals:
      "Interested in a Flagship Digital Presence website with a live operations desk and on-site AI concierge.",
  },
  "ai-engine": {
    option: PACKAGE_SELECT_OPTIONS[1],
    goals:
      "Interested in the 24/7 AI Lead & Booking Engine (WhatsApp/Telegram bilingual AI employee, instant alerts, and 7:00 PM EAT daily owner digest).",
  },
  "full-operations": {
    option: PACKAGE_SELECT_OPTIONS[2],
    goals:
      "Interested in Full Operations & Revenue Automation (flagship website, custom automated workflows, a private AI employee, and your customer & accounting records kept in sync).",
  },
  payguard: {
    option: PACKAGE_SELECT_OPTIONS[2],
    goals:
      "Interested in Origin PayGuard (M-Pesa Till receipts confirmed directly by Safaricom, locked void approvals, and WhatsApp rogue-number alerts) as an add-on or custom engagement.",
  },
  audit: {
    option: PACKAGE_SELECT_OPTIONS[3],
    goals:
      "I'd like a free 5-minute audit of my website, WhatsApp response flow, and automation opportunities.",
  },
};

const AUTOMATION_HIGHLIGHTS = [
  {
    index: "01",
    title: "Managed AI Employees",
    detail: "A private, dedicated setup for each business, replying 24/7 in English & Swahili on WhatsApp & Telegram.",
  },
  {
    index: "02",
    title: "Automated Business Workflows",
    detail: "Instant lead intake, 24h/72h quote follow-ups, no-show reminders, and M-Pesa/order records kept up to date.",
  },
  {
    index: "03",
    title: "7:00 PM EAT Daily Owner Digest",
    detail: "Every evening, one crisp Gmail or WhatsApp brief summarizing leads, bookings, and pending actions.",
  },
];

export function AgencyPage() {
  const [selectedPackage, setSelectedPackage] = useState(
    PACKAGE_SELECT_OPTIONS[1]
  );
  const [goals, setGoals] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkgKey = params.get("package");
    if (pkgKey && PACKAGE_QUERY_MAP[pkgKey]) {
      const mapped = PACKAGE_QUERY_MAP[pkgKey];
      queueMicrotask(() => {
        setSelectedPackage(mapped.option);
        setGoals(mapped.goals);
      });
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal")
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectScope = (packageLabel: string, goalsText: string) => {
    const match =
      PACKAGE_SELECT_OPTIONS.find((opt) => opt === packageLabel) ??
      PACKAGE_SELECT_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(packageLabel.split(" ")[0].toLowerCase())
      );
    setSelectedPackage(match ?? PACKAGE_SELECT_OPTIONS[1]);
    setGoals(goalsText);
    const briefEl = document.getElementById("brief");
    if (briefEl) {
      briefEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#111315]">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* HERO — Asymmetric Editorial Composition */}
        <section className="mx-auto max-w-[1240px] px-5 pt-5 pb-10 sm:px-8 sm:pt-5 sm:pb-14">
          {/* Top coordinate hairline */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
            <span>Nairobi, Kenya · Digital Systems Studio</span>
            <span>Websites · Workflows · AI Agents</span>
          </div>
          <div className="anim-rule h-[1px] w-full bg-[#DDD9CE]" />

          <div className="mt-5 grid grid-cols-1 gap-8 lg:mt-6 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left editorial copy — PAS framing */}
            <div className="lg:col-span-7">
              <p className="anim-mask-1 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F3D3E] lg:-mt-1">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#A8874F]" />
                For Kenyan businesses losing enquiries
              </p>
              <h1 className="anim-mask-1 mt-3 text-[40px] font-semibold leading-[0.98] tracking-[-0.045em] text-[#111315] sm:text-[54px] lg:text-[60px]">
                Stop losing clients{" "}<br />{" "}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-[#0F3D3E]">
                  to slow replies.
                </span>
              </h1>

              <p className="anim-mask-2 mt-4 max-w-[560px] text-[15px] leading-[1.6] text-[#4A505A] sm:text-[16px]">
                A customer who messages at 9 PM and waits until morning often
                books with whoever answered first. Origin Technologies builds
                flagship websites that earn trust in seconds, plus a 24/7 AI
                booking engine that replies on WhatsApp in English, Swahili or
                Sheng — and logs every lead for you.
              </p>

              <div className="anim-mask-3 mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectScope(
                      PACKAGE_QUERY_MAP.audit.option,
                      PACKAGE_QUERY_MAP.audit.goals
                    )
                  }
                  className="group inline-flex min-h-[48px] items-center justify-center bg-[#111315] px-6 text-[14px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
                >
                  Get Your Free 5-Min Audit
                  <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
                <a
                  href="#work"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#111315] bg-transparent px-5 text-[14px] font-medium text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F7F6F2]"
                >
                  See Live Demos
                </a>
                <Link
                  href="/automations#ai-sandbox"
                  className="font-mono text-[12.5px] text-[#0F3D3E] underline decoration-[#0F3D3E]/40 underline-offset-4 transition-colors hover:decoration-[#0F3D3E]"
                >
                  Test AI Agent →
                </Link>
              </div>

              {/* Proof-before-payment strip — verifiable facts only */}
              <ul className="anim-mask-3 mt-6 grid grid-cols-1 divide-y divide-[#DDD9CE] border-y border-[#DDD9CE] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { n: "08", t: "Live industry demos you can click today" },
                  { n: "KSh", t: "Transparent pricing, published on this page" },
                  { n: "5 min", t: "Free audit before you commit to anything" },
                ].map((item) => (
                  <li key={item.n} className="flex items-baseline gap-3 py-3 sm:block sm:px-4 sm:py-4 sm:first:pl-0">
                    <span className="shrink-0 font-mono text-[15px] font-medium text-[#0F3D3E] sm:text-[17px]">
                      {item.n}
                    </span>
                    <span className="text-[12.5px] leading-[1.45] text-[#4A505A] sm:mt-1 sm:block">
                      {item.t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right architectural frame — live flagship showcase */}
            <div className="lg:col-span-5">
              <div className="anim-mask-3 relative border border-[#CFC9BA] bg-white shadow-[0_30px_60px_-40px_rgba(17,19,21,0.45)]">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[2px] bg-[#A8874F]" />
                <a
                  href="https://safari-travel-template-origin-technologies1.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="flex items-center justify-between border-b border-[#E5E1D6] px-3.5 py-2.5">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#535862]">
                      08 / Mara &amp; Rift Expeditions
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0F3D3E]">
                      <span aria-hidden="true" className="signal-dot inline-block h-1.5 w-1.5 rounded-full bg-[#0F3D3E]" />
                      Live ↗
                    </span>
                  </div>
                  <div className="aspect-[1440/760] w-full overflow-hidden bg-[#0B0D10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/previews/mara-rift-hero.webp"
                      alt="Mara & Rift Expeditions luxury safari website flagship"
                      width={1440}
                      height={760}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
                <div className="grid grid-cols-3 divide-x divide-[#E5E1D6] border-t border-[#E5E1D6]">
                  {HERO_PREVIEWS.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-2 transition-colors hover:bg-[#FAF9F6]"
                    >
                      <div className="aspect-[1440/760] w-full overflow-hidden bg-[#0B0D10]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={1440}
                          height={760}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                      <p className="mt-1.5 truncate text-[11px] font-medium text-[#111315] sm:text-[11.5px]">
                        {item.name}
                      </p>
                    </a>
                  ))}
                </div>
                <a
                  href="#work"
                  className="flex min-h-[42px] items-center justify-between border-t border-[#E5E1D6] px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862] transition-colors hover:text-[#111315]"
                >
                  <span>Selected work · 08 live flagships</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="mt-3 text-right font-serif text-[15px] italic text-[#535862]">
                Real builds. Click any screen to open it live.
              </p>
            </div>
          </div>
        </section>

        {/* QUIET EDITORIAL MARQUEE */}
        <div
          aria-label="Core technical capabilities"
          className="overflow-hidden border-y border-[#DDD9CE] bg-[#EFECE4] py-3.5"
        >
          <div className="ticker-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.1em] text-[#22262B]"
              >
                <span className="px-6">{item}</span>
                <span aria-hidden="true" className="text-[#9E9889]">
                  —
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* PICK-YOUR-INDUSTRY FAST-TRACK STRIP */}
        <IndustryFastTrack onSelectScope={handleSelectScope} />

        {/* WHY A WEBSITE STILL MATTERS (SOCIAL VS. FLAGSHIP SITE) */}
        <WhyWebsiteSection onSelectScope={handleSelectScope} />

        {/* INTERACTIVE BEFORE / AFTER SLIDER + 9 PM CUSTOMER JOURNEY */}
        <BeforeAfterJourney onSelectScope={handleSelectScope} />

        {/* 01 / CAPABILITIES */}
        <section
          id="services"
          className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="reveal flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                01 / Capabilities
              </p>
              <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]">
                More than a website—{" "}
                <span className="font-serif font-normal italic text-[#0F3D3E]">
                  working business systems.
                </span>
              </h2>
            </div>
            <p className="max-w-[420px] text-[14.5px] leading-[1.6] text-[#535862]">
              Most agencies hand over a static brochure and disappear. We wire
              your storefront directly into databases, spreadsheets, alerts, and
              AI agents that save hours every week.
            </p>
          </div>

          <div className="reveal mt-10 grid grid-cols-1 border-t border-l border-[#DDD9CE] md:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const deepLink =
                cap.index === "02"
                  ? { href: "/automations#workflows", label: "Explore workflows" }
                  : cap.index === "03"
                    ? { href: "/automations#ai-agents", label: "Explore Managed AI Agents" }
                    : { href: "#live-demos", label: "Inspect 8 live flagships" };

              return (
                <div
                  key={cap.index}
                  className="group flex flex-col justify-between border-r border-b border-[#DDD9CE] bg-white p-7 transition-colors hover:bg-[#FCFBF8] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[12px] text-[#0F3D3E]">
                        {cap.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[1px] w-8 bg-[#DDD9CE] transition-all duration-300 group-hover:w-12 group-hover:bg-[#0F3D3E]"
                      />
                    </div>
                    <h3 className="mt-4 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#111315]">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#535862]">
                      {cap.description}
                    </p>
                  </div>

                  <div>
                    <ul className="mt-6 space-y-2 border-t border-[#ECE9E0] pt-5">
                      {cap.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#22262B]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#111315]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-[#ECE9E0] pt-4">
                      <Link
                        href={deepLink.href}
                        className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#0F3D3E] transition-colors hover:text-[#111315]"
                      >
                        <span>{deepLink.label}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dedicated Business Automations & AI Agents Editorial Bridge */}
          <div className="reveal mt-10 grid grid-cols-1 border border-[#272B33] bg-[#16191E] text-[#F7F6F2] lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-[#272B33] p-7 sm:p-9 lg:col-span-6 lg:border-r lg:border-b-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FB5B0]">
                  Dedicated Practice · Business Automations
                </p>
                <h3 className="mt-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F7F6F2] sm:text-[32px]">
                  Already have a website? Add{" "}
                  <span className="font-serif font-normal italic text-[#C5C9D0]">
                    workflows &amp; 24/7 AI employees.
                  </span>
                </h3>
                <p className="mt-3 max-w-[480px] text-[14px] leading-[1.65] text-[#A6AEB9]">
                  Explore our dedicated Business Automations practice—private
                  AI employees for WhatsApp &amp; Telegram, interactive
                  sector playbooks, and automated business workflows built for
                  Nairobi teams.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/automations"
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#F7F6F2] px-6 text-[13.5px] font-medium text-[#111315] transition-colors hover:bg-[#8FB5B0]"
                >
                  Explore Business Automations →
                </Link>
                <Link
                  href="/automations#workflows"
                  className="font-mono text-[12px] text-[#C5C9D0] underline decoration-[#C5C9D0]/40 underline-offset-4 hover:text-white"
                >
                  View workflows
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#272B33] lg:col-span-6">
              {AUTOMATION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.index}
                  className="flex items-start gap-4 p-6 sm:px-8 sm:py-6"
                >
                  <span className="mt-0.5 font-mono text-[11.5px] text-[#8FB5B0]">
                    {item.index}
                  </span>
                  <div>
                    <h4 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#F7F6F2]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-[#A6AEB9]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industries strip */}
          <div className="reveal mt-8 flex flex-col gap-3 border-b border-[#DDD9CE] pb-6 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
              Built for Kenyan SMEs
            </span>
            <p className="text-[13.5px] leading-[1.6] text-[#22262B] sm:text-right">
              {INDUSTRIES.join("  ·  ")}
            </p>
          </div>
        </section>

        {/* 02 / SELECTED WORK — MATTE CHARCOAL BAND */}
        <CaseStudy />

        {/* 03 / REVENUE LEAK CALCULATOR */}
        <RevenueLeakCalculator onSelectScope={handleSelectScope} />

        {/* 04 / COMPARISON */}
        <ComparisonMatrix />

        {/* 05 / PACKAGES & INVESTMENT */}
        <PackagesSection onSelectScope={handleSelectScope} />

        {/* 04 / PROCESS */}
        <section
          id="process"
          className="border-t border-[#DDD9CE] bg-[#EFECE4] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-4 border-b border-[#D5D0C3] pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                  06 / How We Work
                </p>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[40px]">
                  From first call to{" "}
                  <span className="font-serif font-normal italic text-[#0F3D3E]">
                    live orders in days.
                  </span>
                </h2>
              </div>
              <p className="max-w-[380px] text-[14px] leading-[1.6] text-[#535862]">
                Direct communication with the engineer building your system—no
                middlemen, no bloated timelines.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="border-t border-[#111315] pt-5"
                >
                  <div className="flex items-center justify-between font-mono text-[11.5px] text-[#535862]">
                    <span>{step.index}</span>
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-[#111315]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4A505A]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / COMMON QUESTIONS */}
        <FaqSection />

        {/* 06 / BRIEF FORM (also reachable via /#contact) */}
        <span id="contact" aria-hidden="true" className="block" />
        <BriefForm
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
          goals={goals}
          onGoalsChange={setGoals}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
