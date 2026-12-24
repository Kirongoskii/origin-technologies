"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/site";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#DDD9CE] bg-[#F7F6F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial heading */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
              07 / Common Questions
            </p>
            <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[38px]">
              Straight answers{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                before we start.
              </span>
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-[#535862]">
              Clear timelines, M-Pesa &amp; bank payment terms, full ownership of
              your website and customer data, and transparent AI chat pricing.
            </p>
          </div>

          {/* Right editorial hairline accordion */}
          <div className="border-t border-[#111315] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="border-b border-[#DDD9CE]"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#0F3D3E]"
                  >
                    <span className="flex items-baseline gap-3.5 pr-2">
                      <span className="font-mono text-[11.5px] text-[#535862]">
                        0{idx + 1}
                      </span>
                      <span className="text-[15.5px] font-medium leading-[1.35] text-[#111315] sm:text-[17px]">
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#DDD9CE] bg-white font-mono text-[15px] text-[#0F3D3E]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pl-7 pr-4 text-[14.5px] leading-[1.65] text-[#4A505A] sm:pl-9 sm:pr-10"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
