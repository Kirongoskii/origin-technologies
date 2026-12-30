"use client";

import { FlagshipDemos } from "@/components/FlagshipDemos";

export function CaseStudy() {
  return (
    <section
      id="work"
      className="border-y border-white/[0.08] bg-[#020203] py-14 text-white sm:py-20 art-section art-grid"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* New flagship live demos — Karura Table & Meridian East Africa */}
        <FlagshipDemos />
      </div>
    </section>
  );
}
