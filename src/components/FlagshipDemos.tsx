"use client";

import { useEffect, useState } from "react";
import { DEMO_CATEGORIES, FLAGSHIP_DEMOS } from "@/data/site";

export function FlagshipDemos() {
  const [category, setCategory] = useState<(typeof DEMO_CATEGORIES)[number]>("All");

  useEffect(() => {
    const onSelectDemo = () => setCategory("All");
    window.addEventListener("origin:select-demo", onSelectDemo);
    return () => window.removeEventListener("origin:select-demo", onSelectDemo);
  }, []);
  const demos =
    category === "All"
      ? FLAGSHIP_DEMOS
      : FLAGSHIP_DEMOS.filter((d) => d.category === category);

  return (
    <div id="live-demos" className="mt-16 border-t border-[#272B33] pt-12 sm:mt-24 sm:pt-16">
      {/* Sub-header */}
      <div className="reveal flex flex-col justify-between gap-6 border-b border-[#272B33] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9BA3AE]">
            02 / Selected Work
            <span className="whitespace-nowrap"> — Eight Live Industry Flagships</span>
          </p>
          <h3 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F7F6F2] sm:text-[38px]">
            Eight industries.{" "}
            <span className="font-serif font-normal italic text-[#C5C9D0]">
              Eight live systems.
            </span>
          </h3>
        </div>
        <p className="max-w-[440px] text-[14.5px] leading-[1.6] text-[#A6AEB9]">
          Every flagship below is live and ready to adapt for your business —
          each with premium editorial design, interactive 3D, a trained AI
          assistant, customer database, and a private staff dashboard.
        </p>
      </div>

      {/* Industry index filter — editorial underlined tabs */}
      <div className="mt-6 flex flex-col gap-3 border-b border-[#272B33] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter flagship demos by industry"
          className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-6"
        >
          {DEMO_CATEGORIES.map((cat) => {
            const active = cat === category;
            const count =
              cat === "All"
                ? FLAGSHIP_DEMOS.length
                : FLAGSHIP_DEMOS.filter((d) => d.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`relative flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-medium transition-colors ${
                  active ? "text-[#F7F6F2]" : "text-[#8E96A3] hover:text-[#D8DCE3]"
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono text-[10.5px] text-[#8A93A0]">
                  {String(count).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#F7F6F2] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7D8592]">
          Showing {String(demos.length).padStart(2, "0")} / 08
        </p>
      </div>

      {/* Editorial index grid */}
      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {demos.map((demo) => (
          <article id={`demo-${demo.id}`} key={demo.id} className="group/card flex min-w-0 flex-col scroll-mt-24">
            {/* Framed live preview */}
            <a
              href={demo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${demo.name} live demo`}
              className="group block border border-[#2B303A] bg-[#0E1013] transition-colors hover:border-[#4A5160]"
            >
              <div className="flex items-center justify-between border-b border-[#23272F] px-4 py-2.5">
                <span className="truncate font-mono text-[11px] text-[#8E96A3]">
                  {demo.displayUrl}
                </span>
                <span className="shrink-0 pl-2 font-mono text-[11px] text-[#7D8592]">
                  LIVE DEMO
                </span>
              </div>
              <div className="relative aspect-[1440/760] w-full overflow-hidden bg-[#090B0E]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={demo.image}
                  alt={demo.imageAlt}
                  width={1440}
                  height={760}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
            </a>

            {/* Index row */}
            <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-[#272B33] pt-4">
              <p className="min-w-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E96A3]">
                {demo.sector}
              </p>
              <span className="shrink-0 font-mono text-[11px] text-[#8A93A0]">
                {demo.index} / 08
              </span>
            </div>

            <h4 className="mt-2.5 text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F7F6F2] sm:text-[25px]">
              {demo.name}
            </h4>
            <p className="mt-1 font-serif text-[17px] italic text-[#C5C9D0]">
              {demo.tagline}
            </p>
            <p className="mt-3 max-w-[520px] text-[14px] leading-[1.6] text-[#A6AEB9]">
              {demo.description}
            </p>
            <p className="mt-3 font-mono text-[11px] leading-[1.6] tracking-[0.04em] text-[#7D8592]">
              {demo.stack.join("  ·  ")}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={demo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#F7F6F2] px-5 text-[13.5px] font-medium text-[#111315] transition-colors hover:bg-white"
              >
                Open Live Demo <span aria-hidden="true">↗</span>
              </a>
              {demo.opsLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#3A404B] px-4 text-[13.5px] font-medium text-[#D8DCE3] transition-colors hover:border-[#F7F6F2] hover:text-white"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
