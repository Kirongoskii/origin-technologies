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
    <div id="live-demos" className="scroll-mt-20">
      {/* Sub-header */}
      <div className="reveal flex flex-col justify-between gap-6 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px]">
            Live demos for eight industries.
          </h2>
        </div>
        <p className="max-w-[440px] text-[14.5px] leading-[1.6] text-white/85">
          Each demo is a working site we can adapt for your business, with
          an AI assistant, a customer database and a private staff dashboard.
        </p>
      </div>

      {/* Industry index filter — editorial underlined tabs */}
      <div className="mt-6 flex flex-col gap-3 border-b border-white/[0.12] pb-4 sm:flex-row sm:items-center sm:justify-between">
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
                  active ? "text-white" : "text-white/50 hover:text-white/85"
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono text-[12px] text-white/50">
                  {count}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-white transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial index grid */}
      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
        {demos.map((demo) => (
          <article id={`demo-${demo.id}`} key={demo.id} className="group/card flex min-w-0 flex-col scroll-mt-24">
            {/* Framed live preview */}
            <a
              href={demo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${demo.name} live demo`}
              className="group block overflow-hidden rounded-[22px] border border-white/[0.11] bg-[#0A0A0C] transition-colors hover:border-white/25"
            >
              <div className="relative aspect-[1440/760] w-full overflow-hidden bg-[#0A0A0C]">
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
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <p className="min-w-0 font-mono text-[12px] text-white/50 font-medium">
                {demo.sector}
              </p>
            </div>

            <h4 className="mt-2.5 text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[25px]">
              {demo.name}
            </h4>
            <p className="mt-3 max-w-[520px] text-[14px] leading-[1.6] text-white/85">
              {demo.description}
            </p>
            <p className="mt-3 font-mono text-[12px] leading-[1.6] text-white/50">
              {demo.stack.join("  ·  ")}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={demo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-white px-5 text-[13.5px] font-medium text-[#050506] transition-colors hover:bg-white/90 rounded-full"
              >
                Open demo <span aria-hidden="true">↗</span>
              </a>
              {demo.opsLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 px-2 text-[13.5px] font-medium text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white rounded-full"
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
