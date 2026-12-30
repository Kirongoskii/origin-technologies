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
      className="border-t border-white/[0.12] bg-[#020203] py-14 sm:py-20 art-section art-arcs-reverse"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial heading */}
          <div className="lg:col-span-4">
            <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px]">
              Straight answers{" "}
              before we start.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-white/55">
              Clear timelines, M-Pesa &amp; bank payment terms, full ownership of
              your website and customer data, and transparent AI chat pricing.
            </p>
          </div>

          {/* Right editorial hairline accordion */}
          <div className="border-t border-white/[0.12] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="border-b border-white/[0.12]"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white/80"
                  >
                    <span className="flex items-baseline pr-2">
                      <span className="text-[15.5px] font-medium leading-[1.35] text-white sm:text-[17px]">
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-[15px] text-white/80"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pr-4 text-[14.5px] leading-[1.65] text-white sm:pr-10"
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
