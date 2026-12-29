"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { CaseStudy } from "@/components/CaseStudy";
import { BeforeAfterJourney } from "@/components/BeforeAfterJourney";
import { PackagesSection } from "@/components/PackagesSection";
import { RevenueLeakCalculator } from "@/components/RevenueLeakCalculator";
import { ComparisonMatrix } from "@/components/ComparisonMatrix";
import { FaqSection } from "@/components/FaqSection";
import { BriefForm } from "@/components/BriefForm";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import {
  CAPABILITIES,
  INDUSTRIES,
  PACKAGE_SELECT_OPTIONS,
  PROCESS_STEPS,
} from "@/data/site";

const HERO_PREVIEWS = [
  {
    name: "Kora Studio",
    image: "/previews/kora-studio-hero.webp",
    alt: "Kora Studio Nairobi e-commerce demo preview",
    url: "https://ecommerce-template-origin-technologies1.vercel.app",
  },
  {
    name: "Kibo Residences",
    image: "/previews/kibo-residences-hero.webp",
    alt: "Kibo Residences real estate demo preview",
    url: "https://real-estate-template-origin-technologies1.vercel.app",
  },
  {
    name: "Lavington Dental",
    image: "/previews/lavington-clinic-hero.webp",
    alt: "Lavington Dental & Medical clinic demo preview",
    url: "https://clinic-template-origin-technologies1.vercel.app",
  },
];

const PACKAGE_QUERY_MAP: Record<string, { option: string; goals: string }> = {
  flagship: {
    option: PACKAGE_SELECT_OPTIONS[0],
    goals:
      "Interested in a Flagship Digital Presence website with a live operations desk and on-site AI assistant.",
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
    title: "AI assistant on WhatsApp",
    detail: "A private, dedicated setup for each business, replying 24/7 in English & Swahili on WhatsApp & Telegram.",
  },
  {
    index: "02",
    title: "Automatic follow-ups and records",
    detail: "New enquiries saved instantly, quotes followed up, reminders sent and M-Pesa records kept up to date.",
  },
  {
    index: "03",
    title: "Evening summary at 7:00 PM",
    detail: "Every evening, one crisp Gmail or WhatsApp brief summarizing leads, bookings, and pending actions.",
  },
];

export function AgencyPage() {
  const [selectedPackage, setSelectedPackage] = useState(
    PACKAGE_SELECT_OPTIONS[1]
  );
  const [goals, setGoals] = useState("");
  const [activeCapIdx, setActiveCapIdx] = useState(0);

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
        <section className="border-b border-[#DDD9CE] bg-[#F7F6F2] text-[#111315]">
          <div className="mx-auto max-w-[1280px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="mb-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0F5132]">
                  Nairobi · Websites, workflows &amp; 24/7 AI assistants
                </p>
                <h1 className="anim-mask-1 text-[48px] font-semibold leading-[0.94] tracking-[-0.045em] text-[#111315] sm:text-[66px] lg:text-[78px]">
                  Stop losing clients to slow replies.
                </h1>

                <p className="anim-mask-2 mt-6 max-w-[500px] text-[17px] leading-[1.6] text-[#3F454A]">
                  We build websites for Kenyan businesses with a 24/7 AI
                  assistant that answers on WhatsApp in English, Swahili or
                  Sheng and saves every enquiry.
                </p>

                <div className="anim-mask-3 mt-9 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectScope(
                        PACKAGE_QUERY_MAP.audit.option,
                        PACKAGE_QUERY_MAP.audit.goals
                      )
                    }
                    className="group inline-flex min-h-[56px] items-center justify-center bg-[#111315] px-8 text-[15.5px] font-semibold text-[#F7F6F2] transition-all hover:bg-[#0F5132] active:scale-[0.98] cursor-pointer"
                  >
                    Book a free 5-minute audit
                    <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                  <p className="text-[13.5px] font-medium text-[#5A6066]">
                    8 live demos · Published KSh prices
                  </p>
                </div>
              </div>

              <div className="anim-mask-3 lg:col-span-6">
                <a
                  href="https://safari-travel-template-delta.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="aspect-[1440/760] w-full overflow-hidden border border-[#DDD9CE] bg-[#0B0D10] shadow-[0_30px_60px_-34px_rgba(17,19,21,0.35)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/previews/mara-rift-hero.webp"
                      alt="Mara & Rift Expeditions safari website demo"
                      width={1440}
                      height={760}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 flex justify-between text-[13px] text-[#5A6066]">
                    <span className="font-semibold text-[#111315]">Mara &amp; Rift Expeditions</span>
                    <span className="font-medium text-[#0F5132] group-hover:underline">Open live demo ↗</span>
                  </p>
                </a>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {HERO_PREVIEWS.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block min-w-0"
                    >
                      <div className="aspect-[1440/760] w-full overflow-hidden border border-[#DDD9CE] bg-[#0B0D10]">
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
                      <p className="mt-1.5 truncate text-[12px] text-[#5A6066] group-hover:text-[#111315]">
                        {item.name}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CaseStudy />

        {/* 01 / CAPABILITIES */}
        <section
          id="services"
          className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="reveal flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]">
                More than a website:{" "}
                a system that runs your day.
              </h2>
            </div>
            <p className="max-w-[420px] text-[14.5px] leading-[1.6] text-[#535862]">
              We connect your website to your customer database, spreadsheets,
              alerts and AI assistant, so orders and enquiries don&apos;t get lost.
            </p>
          </div>

          {(() => {
            const labels = ["WEBSITES", "WORKFLOWS", "AI ASSISTANTS"];
            const cap = CAPABILITIES[activeCapIdx] ?? CAPABILITIES[0];
            const deepLink =
              cap.index === "02"
                ? { href: "/automations#workflows", label: "See workflows" }
                : cap.index === "03"
                  ? { href: "/automations#ai-agents", label: "See AI assistants" }
                  : { href: "#live-demos", label: "See the live demos" };
            return (
              <div className="reveal mt-10 grid grid-cols-1 items-end gap-10 border border-[#1E2522] bg-[#091210] p-8 text-[#F7F6F2] sm:p-12 lg:grid-cols-12">
                <div className="flex flex-col items-start gap-1 lg:col-span-7" role="tablist" aria-label="Origin capabilities">
                  {CAPABILITIES.map((c, idx) => {
                    const isSel = idx === activeCapIdx;
                    return (
                      <button
                        key={c.index}
                        type="button"
                        role="tab"
                        aria-selected={isSel}
                        onClick={() => setActiveCapIdx(idx)}
                        className={
                          "cursor-pointer text-left text-[clamp(36px,6.2vw,76px)] font-semibold leading-[0.95] tracking-[-0.045em] transition-colors " +
                          (isSel ? "text-[#6EE7B7]" : "text-white/20 hover:text-white/60")
                        }
                      >
                        {labels[idx] ?? c.title}
                      </button>
                    );
                  })}
                </div>
                <div className="border-t border-white/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#F7F6F2]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-white/75">
                    {cap.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {cap.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-white/85">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#6EE7B7]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Link
                      href={deepLink.href}
                      className="inline-flex min-h-[46px] items-center gap-2 bg-[#F7F6F2] px-6 text-[14px] font-semibold text-[#091210] transition-colors hover:bg-[#6EE7B7]"
                    >
                      <span>{deepLink.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Dedicated Business Automations & AI Agents Editorial Bridge */}
          <div className="reveal mt-10 grid grid-cols-1 border border-[#272B33] bg-[#16191E] text-[#F7F6F2] lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-[#272B33] p-7 sm:p-9 lg:col-span-6 lg:border-r lg:border-b-0">
              <div>
                <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F7F6F2] sm:text-[32px]">
                  Already have a website? Add{" "}
                  workflows and a 24/7 AI assistant.
                </h3>
                <p className="mt-3 max-w-[480px] text-[14px] leading-[1.65] text-[#A6AEB9]">
                  Add an AI assistant for WhatsApp and Telegram, and workflows that
                  handle follow-ups, reminders and order records for you.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/automations"
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#F7F6F2] px-6 text-[13.5px] font-medium text-[#111315] transition-colors hover:bg-[#8FB5B0]"
                >
                  See automations
                </Link>
                <Link
                  href="/automations#ai-sandbox"
                  className="text-[14px] text-[#C5C9D0] underline decoration-[#C5C9D0]/40 underline-offset-4 hover:text-white"
                >
                  Try the AI assistant
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#272B33] lg:col-span-6">
              {AUTOMATION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.index}
                  className="flex items-start gap-4 p-6 sm:px-8 sm:py-6"
                >
                  <span className="mt-0.5 font-mono text-[12.5px] text-[#8FB5B0]">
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
            <span className="shrink-0 font-mono text-[12px] text-[#535862] font-medium">
              Who we work with
            </span>
            <p className="text-[13.5px] leading-[1.6] text-[#22262B] sm:text-right">
              {INDUSTRIES.join("  ·  ")}
            </p>
          </div>
        </section>

        <BeforeAfterJourney />

        {/* 03 / REVENUE LEAK CALCULATOR */}
        <RevenueLeakCalculator onSelectScope={handleSelectScope} />

        <PackagesSection onSelectScope={handleSelectScope} />

        <ComparisonMatrix />

        {/* 04 / PROCESS */}
        <section
          id="process"
          className="border-t border-[#DDD9CE] bg-[#EFECE4] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-4 border-b border-[#D5D0C3] pb-8 md:flex-row md:items-end">
              <div>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[40px]">
                  From first call to{" "}
                  live orders.
                </h2>
              </div>
              <p className="max-w-[380px] text-[14px] leading-[1.6] text-[#535862]">
                You speak directly with the person building your system.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="border-t border-[#111315] pt-5"
                >
                  <div className="flex items-center justify-between font-mono text-[12.5px] text-[#535862]">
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
      <MobileStickyCta />
    </div>
  );
}
