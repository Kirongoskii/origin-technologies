"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { CaseStudy } from "@/components/CaseStudy";
import { BeforeAfterJourney } from "@/components/BeforeAfterJourney";
import { PackagesSection } from "@/components/PackagesSection";
import { RevenueLeakCalculator } from "@/components/RevenueLeakCalculator";
import { FaqSection } from "@/components/FaqSection";
import { BriefForm } from "@/components/BriefForm";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import {
  CAPABILITIES,
  INDUSTRIES,
  PACKAGE_SELECT_OPTIONS,
  STARTER_PACKAGE_OPTION,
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
  starter: {
    option: STARTER_PACKAGE_OPTION,
    goals:
      "I'd like to discuss the Starter Website package: a one-page website with my business details and a WhatsApp button.",
  },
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
      briefEl.scrollIntoView({ behavior: "instant", block: "start" });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#020203] text-white">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#020203] text-white art-section art-silk">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[84px] z-0 -translate-x-1/2 select-none whitespace-nowrap text-center font-sans text-[88px] font-bold leading-[0.82] tracking-[-0.045em] text-white sm:top-[92px] sm:text-[150px] lg:text-[196px]"
          >
            Origin
          </p>
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-[176px] pb-16 sm:px-8 sm:pt-[236px] sm:pb-24 lg:pt-[276px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="mb-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/80">
                  Nairobi · Websites, workflows &amp; 24/7 AI assistants
                </p>
                <h1 className="anim-mask-1 text-[48px] font-semibold leading-[0.94] tracking-[-0.045em] text-white sm:text-[66px] lg:text-[78px]">
                  Stop losing clients to slow replies.
                </h1>

                <p className="anim-mask-2 mt-6 max-w-[500px] text-[17px] leading-[1.6] text-white">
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
                    className="group inline-flex min-h-[56px] items-center justify-center bg-white px-8 text-[15.5px] font-semibold text-[#050506] transition-all hover:bg-white/90 active:scale-[0.98] cursor-pointer rounded-full"
                  >
                    Book a free 5-minute audit
                    <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                  <p className="text-[13.5px] font-medium text-white/55">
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
                  <div className="aspect-[1440/760] w-full overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#0A0A0C] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_28px_70px_-20px_rgba(0,0,0,0.88)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/previews/mara-rift-hero.webp"
                      alt="Mara & Rift Expeditions safari website demo"
                      width={1440}
                      height={760}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 flex justify-between text-[13px] text-white/55">
                    <span className="font-semibold text-white">Mara &amp; Rift Expeditions</span>
                    <span className="font-medium text-white/80 group-hover:underline">Open live demo ↗</span>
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
                      <div className="aspect-[1440/760] w-full overflow-hidden rounded-[18px] border border-white/[0.11] bg-[#0A0A0C]">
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
                      <p className="mt-1.5 truncate text-[12px] text-white/55 group-hover:text-white">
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
          className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24 art-section art-arcs"
        >
          <div className="reveal flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
                More than a website:{" "}
                a system that runs your day.
              </h2>
            </div>
            <p className="max-w-[420px] text-[14.5px] leading-[1.6] text-white/55">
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
              <div className="reveal glass-panel mt-10 grid grid-cols-1 items-end gap-10 p-8 text-white sm:p-12 lg:grid-cols-12">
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
                          (isSel ? "text-white/80" : "text-white/20 hover:text-white/60")
                        }
                      >
                        {labels[idx] ?? c.title}
                      </button>
                    );
                  })}
                </div>
                <div className="border-t border-white/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-white/75">
                    {cap.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {cap.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-white/85">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-white/90" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Link
                      href={deepLink.href}
                      className="inline-flex min-h-[46px] items-center gap-2 bg-white px-6 text-[14px] font-semibold text-[#050506] transition-colors hover:bg-white/90 rounded-full"
                    >
                      <span>{deepLink.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Industries strip */}
          <div className="reveal mt-8 flex flex-col gap-3 border-b border-white/[0.12] pb-6 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="shrink-0 font-mono text-[12px] text-white/55 font-medium">
              Who we work with
            </span>
            <p className="text-[13.5px] leading-[1.6] text-white sm:text-right">
              {INDUSTRIES.join("  ·  ")}
            </p>
          </div>
        </section>

        <BeforeAfterJourney />

        {/* 03 / REVENUE LEAK CALCULATOR */}
        <RevenueLeakCalculator onSelectScope={handleSelectScope} />

        <PackagesSection onSelectScope={handleSelectScope} />


        {/* 04 / PROCESS */}
        <section
          id="process"
          className="border-t border-white/[0.12] bg-[#020203] py-14 sm:py-20 art-section art-contours"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-8 md:flex-row md:items-end">
              <div>
                <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
                  From first call to{" "}
                  live orders.
                </h2>
              </div>
              <p className="max-w-[380px] text-[14px] leading-[1.6] text-white/55">
                You speak directly with the person building your system.
              </p>
            </div>

            <div className="reveal mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="border-t border-white/[0.12] pt-5"
                >
                  <div className="flex items-center justify-between text-[12.5px] text-white/55">
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-white">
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
