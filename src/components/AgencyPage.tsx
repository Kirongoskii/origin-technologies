"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { CaseStudy } from "@/components/CaseStudy";
import { PricingSection } from "@/components/PricingSection";
import { PackagesSection } from "@/components/PackagesSection";
import { FaqSection } from "@/components/FaqSection";
import { BriefForm } from "@/components/BriefForm";
import {
  CAPABILITIES,
  CONTACT,
  FLAGSHIP_DEMOS,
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

export function AgencyPage() {
  const [selectedPackage, setSelectedPackage] = useState(
    PACKAGE_SELECT_OPTIONS[1]
  );
  const [goals, setGoals] = useState("");

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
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

      <main>
        {/* HERO — Asymmetric Editorial Composition */}
        <section className="mx-auto max-w-[1240px] px-5 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-12">
          {/* Top coordinate hairline */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
            <span>Nairobi, Kenya · Digital Systems Studio</span>
            <span>Websites · Workflows · AI Agents</span>
          </div>
          <div className="anim-rule h-[1px] w-full bg-[#DDD9CE]" />

          <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-7 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left editorial copy */}
            <div className="lg:col-span-7">
              <h1 className="anim-mask-1 text-[38px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#111315] sm:text-[50px] lg:text-[58px]">
                Websites, workflows &amp; AI agents{" "}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-[#0F3D3E]">
                  built for Kenyan businesses.
                </span>
              </h1>

              <p className="anim-mask-2 mt-4 max-w-[540px] text-[15px] leading-[1.6] text-[#4A505A] sm:text-[16px]">
                Origin Technologies designs and engineers complete digital
                operations for Nairobi SMEs—pairing fast Next.js websites and 3D
                product showcases with Supabase databases, n8n automations, and
                24/7 Swahili &amp; English AI sales assistants.
              </p>

              <div className="anim-mask-3 mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#brief"
                  className="inline-flex h-11 items-center justify-center bg-[#111315] px-6 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
                >
                  Book a free 5-minute audit
                </a>
                <a
                  href="#work"
                  className="inline-flex h-11 items-center justify-center border border-[#111315] px-5 text-[13.5px] font-medium text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F7F6F2]"
                >
                  See 8 live demos
                </a>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[12.5px] text-[#0F3D3E] underline decoration-[#0F3D3E]/40 underline-offset-4 hover:decoration-[#0F3D3E]"
                >
                  WhatsApp {CONTACT.whatsappDisplay} ↗
                </a>
              </div>

              {/* Quiet studio figures */}
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#DDD9CE] pt-4">
                <div>
                  <p className="font-mono text-[16px] font-medium text-[#111315] sm:text-[18px]">
                    08
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#535862]">
                    Live industry flagships
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[16px] font-medium text-[#111315] sm:text-[18px]">
                    KSh pricing
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#535862]">
                    Clear setup &amp; retainers
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[16px] font-medium text-[#111315] sm:text-[18px]">
                    24/7 AI
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#535862]">
                    EN · SW · Sheng
                  </p>
                </div>
              </div>
            </div>

            {/* Right architectural frame — index of live flagships */}
            <div className="lg:col-span-5">
              <div className="anim-mask-3 border border-[#D4CFC3] bg-white">
                <a
                  href="https://safari-travel-template-origin-technologies1.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="flex items-center justify-between border-b border-[#E5E1D6] px-3.5 py-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#535862]">
                      08 / Mara &amp; Rift Expeditions
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0F3D3E]">
                      Live ↗
                    </span>
                  </div>
                  <div className="aspect-[1440/760] w-full overflow-hidden bg-[#0B0D10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/previews/mara-rift-hero.webp"
                      alt="Mara & Rift Expeditions safari flagship built by Origin Technologies"
                      width={1440}
                      height={760}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
                <div className="grid grid-cols-3 border-t border-[#E5E1D6]">
                  {HERO_PREVIEWS.map((item, i) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group block min-w-0 p-2 ${i > 0 ? "border-l border-[#E5E1D6]" : ""}`}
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
                  href="#live-demos"
                  className="flex min-h-[40px] items-center justify-between border-t border-[#E5E1D6] px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862] transition-colors hover:text-[#111315]"
                >
                  <span>Selected work · 08 live flagships</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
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

        {/* 01 / CAPABILITIES */}
        <section id="services" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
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
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className="flex flex-col justify-between border-r border-b border-[#DDD9CE] bg-white p-7 sm:p-8"
              >
                <div>
                  <span className="font-mono text-[12px] text-[#0F3D3E]">
                    {cap.index}
                  </span>
                  <h3 className="mt-4 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#111315]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#535862]">
                    {cap.description}
                  </p>
                </div>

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
              </div>
            ))}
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

        {/* 03 / PACKAGES & INVESTMENT */}
        <PackagesSection onSelectScope={handleSelectScope} />

        {/* 04 / PRICING & INTERACTIVE SCOPE ESTIMATOR */}
        <PricingSection onSelectScope={handleSelectScope} />

        {/* 04 / PROCESS */}
        <section
          id="process"
          className="border-t border-[#DDD9CE] bg-[#EFECE4] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal flex flex-col justify-between gap-4 border-b border-[#D5D0C3] pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                  05 / How We Work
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

        {/* 06 / BRIEF FORM */}
        <BriefForm
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
          goals={goals}
          onGoalsChange={setGoals}
        />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#23272F] bg-[#111315] py-12 text-[#F7F6F2]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-[#23272F] pb-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center border border-[#F7F6F2] bg-[#F7F6F2] text-[11px] font-semibold text-[#111315]">
                  O
                </span>
                <span className="text-[15px] font-semibold tracking-[-0.015em]">
                  Origin Technologies
                </span>
              </div>
              <p className="mt-3 max-w-[340px] text-[13.5px] leading-[1.6] text-[#9BA3AE]">
                Nairobi digital studio building websites, interactive 3D
                experiences, business workflows, and AI agents for Kenyan SMEs.
              </p>
            </div>

            <div className="md:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7F8794]">
                Live Showcase · 08 Flagships
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-[#C5C9D0] md:grid-cols-2">
                {FLAGSHIP_DEMOS.map((demo) => (
                  <li key={demo.id} className="flex gap-2">
                    <span className="pt-[3px] font-mono text-[10.5px] text-[#7F8794]">
                      {demo.index}
                    </span>
                    <a
                      href={demo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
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
                    className="hover:text-white"
                  >
                    WhatsApp: {CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="hover:text-white"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li className="text-[#7F8794]">Nairobi, Kenya (EAT)</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 text-[12px] text-[#7F8794] sm:flex-row">
            <p>© 2026 Origin Technologies. All rights reserved.</p>
            <p className="font-mono">Built in Nairobi · Powered by Next.js &amp; Vercel</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
