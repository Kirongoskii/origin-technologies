"use client";

import { FlagshipDemos } from "@/components/FlagshipDemos";

export function CaseStudy() {
  return (
    <section
      id="work"
      className="border-y border-[#23272F] bg-[#111315] py-14 text-[#F7F6F2] sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* New flagship live demos — Karura Table & Meridian East Africa */}
        <FlagshipDemos />
      </div>
    </section>
  );
}
