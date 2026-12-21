"use client";

import { useState } from "react";
import { CASE_STUDY_SCREENS } from "@/data/site";

const STACK_SPECS = [
  { label: "Frontend & 3D", value: "Next.js 16 · Tailwind CSS · Three.js PET Bottles" },
  { label: "Database", value: "Supabase Postgres (orders, tracking & admin)" },
  { label: "Automations", value: "n8n → Google Sheets + instant Gmail alerts" },
  { label: "AI Assistant", value: "Gemini 24/7 Sales Agent (English & Swahili)" },
];

export function CaseStudy() {
  const [activeId, setActiveId] = useState(CASE_STUDY_SCREENS[0].id);
  const current =
    CASE_STUDY_SCREENS.find((s) => s.id === activeId) ?? CASE_STUDY_SCREENS[0];

  return (
    <section
      id="work"
      className="border-y border-[#23272F] bg-[#111315] py-16 text-[#F7F6F2] sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section header */}
        <div className="reveal flex flex-col justify-between gap-6 border-b border-[#272B33] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA3AE]">
              02 / Selected Work — Live Production System
            </p>
            <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F7F6F2] sm:text-[42px]">
              Meadowlay Farm{" "}
              <span className="font-serif font-normal italic text-[#C5C9D0]">
                &amp; Kabudho Springs
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[14.5px] leading-[1.6] text-[#A6AEB9]">
            A complete Kenyan agribusiness &amp; spring water platform built from
            scratch: storefront, interactive 3D bottles, self-serve customer
            order tracker, private admin panel, and live n8n automations.
          </p>
        </div>

        {/* Interactive screen tabs */}
        <div className="reveal mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#272B33] pb-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2" role="tablist">
            {CASE_STUDY_SCREENS.map((screen) => {
              const isActive = screen.id === current.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(screen.id)}
                  className={`relative pb-2 text-left text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-[#F7F6F2]"
                      : "text-[#7F8794] hover:text-[#C5C9D0]"
                  }`}
                >
                  <span className="mr-2 font-mono text-[11px] text-[#6B7380]">
                    {screen.index}
                  </span>
                  {screen.label}
                  {isActive && (
                    <span className="absolute right-0 bottom-[-17px] left-0 h-[2px] bg-[#F7F6F2]" />
                  )}
                </button>
              );
            })}
          </div>

          <a
            href={current.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[12px] text-[#F7F6F2] underline decoration-[#535A66] underline-offset-4 transition-colors hover:decoration-[#F7F6F2]"
          >
            {current.liveLabel} ↗
          </a>
        </div>

        {/* Main showcase grid */}
        <div className="reveal mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Framed real screenshot */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden border border-[#2B303A] bg-[#0B0D10]">
              <div className="flex items-center justify-between border-b border-[#23272F] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[#8E96A3]">
                  {current.liveUrl.replace("https://", "")}
                </span>
                <span className="font-mono text-[11px] text-[#7D8592]">
                  LIVE · VERCEL
                </span>
              </div>
              <div className="relative aspect-[1024/540] w-full bg-[#090B0E]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <h3 className="text-[16px] font-medium text-[#F7F6F2]">
                {current.title}
              </h3>
              <p className="max-w-[520px] text-[13.5px] leading-[1.55] text-[#9BA3AE]">
                {current.caption}
              </p>
            </div>
          </div>

          {/* Right column: real architecture & direct links */}
          <div className="flex flex-col justify-between border-t border-[#272B33] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E96A3]">
                Production Stack
              </p>
              <dl className="mt-4 divide-y divide-[#23272F] border-y border-[#23272F]">
                {STACK_SPECS.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7F8794]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-[13.5px] leading-[1.45] text-[#E4E7EC]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E96A3]">
                Inspect Live Endpoints
              </p>
              <ul className="mt-3 space-y-2">
                {CASE_STUDY_SCREENS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-[#23272F] px-3.5 py-2.5 text-[13px] text-[#D8DCE3] transition-colors hover:border-[#F7F6F2] hover:text-white"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-[#8E96A3]">
                        Visit ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
