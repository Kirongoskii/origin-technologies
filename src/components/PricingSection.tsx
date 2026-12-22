"use client";

import { useState } from "react";
import {
  ESTIMATOR_OPTIONS,
  PACKAGES,
  RETAINERS,
} from "@/data/site";

interface PricingSectionProps {
  onSelectScope: (packageLabel: string, prefillGoals: string) => void;
}

export function PricingSection({ onSelectScope }: PricingSectionProps) {
  const [mode, setMode] = useState<"build" | "retainer">("build");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "site",
    "db-admin",
    "n8n-alerts",
  ]);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const chosen = ESTIMATOR_OPTIONS.filter((opt) =>
    selectedIds.includes(opt.id)
  );
  const minTotal = chosen.reduce((acc, opt) => acc + opt.minAdd, 0);
  const maxTotal = chosen.reduce((acc, opt) => acc + opt.maxAdd, 0);
  const maxWeight = Math.max(...chosen.map((o) => o.tierWeight), 1);

  const recommendedTier =
    maxWeight === 3 || minTotal >= 55000
      ? "Premium + AI (KSh 60,000 – 100,000+)"
      : maxWeight === 2 || minTotal >= 28000
      ? "Professional (KSh 30,000 – 55,000)"
      : "Starter (KSh 15,000 – 25,000)";

  const handleUseEstimate = () => {
    const scopeSummary = `Interested in: ${chosen
      .map((c) => c.label)
      .join(", ")}. Estimated range: KSh ${minTotal.toLocaleString()} – ${maxTotal.toLocaleString()}.`;
    onSelectScope(recommendedTier, scopeSummary);
  };

  return (
    <section id="pricing" className="bg-[#F7F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header + Toggle */}
        <div className="reveal flex flex-col justify-between gap-6 border-b border-[#DDD9CE] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
              04 / Website Build Pricing (KSh)
            </p>
            <h2 className="mt-3 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111315] sm:text-[42px]">
              Lighter website builds{" "}
              <span className="font-serif font-normal italic text-[#0F3D3E]">
                Kenyan SMEs.
              </span>
            </h2>
          </div>

          <div
            className="inline-flex border border-[#DDD9CE] bg-white p-1"
            role="tablist"
            aria-label="Pricing mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "build"}
              onClick={() => setMode("build")}
              className={`min-h-[44px] px-4 py-2 text-[13px] font-medium transition-colors ${
                mode === "build"
                  ? "bg-[#111315] text-[#F7F6F2]"
                  : "text-[#535862] hover:text-[#111315]"
              }`}
            >
              Project Builds
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "retainer"}
              onClick={() => setMode("retainer")}
              className={`min-h-[44px] px-4 py-2 text-[13px] font-medium transition-colors ${
                mode === "retainer"
                  ? "bg-[#111315] text-[#F7F6F2]"
                  : "text-[#535862] hover:text-[#111315]"
              }`}
            >
              Monthly Care + AI
            </button>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="reveal mt-10">
        {mode === "build" ? (
          <div className="grid grid-cols-1 border-t border-l border-[#DDD9CE] lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between border-r border-b border-[#DDD9CE] p-7 sm:p-8 ${
                  pkg.recommended
                    ? "bg-white border-t-2 border-t-[#0F3D3E]"
                    : "bg-[#FBFBF9]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
                      {pkg.index} / {pkg.turnaround}
                    </span>
                    {pkg.recommended && (
                      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F3D3E]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.025em] text-[#111315]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 font-mono text-[19px] font-medium tracking-[-0.02em] text-[#0F3D3E]">
                    {pkg.price}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#535862]">
                    {pkg.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E8E5DC] pt-6">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#22262B]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0F3D3E]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectScope(
                      `${pkg.name} (${pkg.price})`,
                      `I'd like to discuss the ${pkg.name} package (${pkg.price}) for my business.`
                    )
                  }
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center text-[13.5px] font-medium transition-colors ${
                    pkg.recommended
                      ? "bg-[#0F3D3E] text-[#F7F6F2] hover:bg-[#0A2B2C]"
                      : "border border-[#111315] bg-transparent text-[#111315] hover:bg-[#111315] hover:text-[#F7F6F2]"
                  }`}
                >
                  Select {pkg.name}
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 border-t border-l border-[#DDD9CE] lg:grid-cols-3">
              {RETAINERS.map((ret) => (
                <article
                  key={ret.id}
                  className={`flex flex-col justify-between border-r border-b border-[#DDD9CE] p-7 sm:p-8 ${
                    ret.recommended
                      ? "bg-white border-t-2 border-t-[#0F3D3E]"
                      : "bg-[#FBFBF9]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-[#535862]">
                        {ret.index} / Monthly Care
                      </span>
                      {ret.recommended && (
                        <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F3D3E]">
                          Recommended
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.025em] text-[#111315]">
                      {ret.name}
                    </h3>
                    <p className="mt-2 whitespace-nowrap font-mono text-[17.5px] font-medium tracking-[-0.02em] text-[#0F3D3E] xl:text-[19px]">
                      {ret.price}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#535862]">
                      {ret.summary}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-[#E8E5DC] pt-6">
                      {ret.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#22262B]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0F3D3E]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectScope(
                        "Monthly Care + AI (KSh 3,500 – 25,000/mo)",
                        `I'm interested in the ${ret.name} plan (${ret.price}).`
                      )
                    }
                    className={`mt-8 inline-flex h-11 w-full items-center justify-center text-[13.5px] font-medium transition-colors ${
                      ret.recommended
                        ? "bg-[#0F3D3E] text-[#F7F6F2] hover:bg-[#0A2B2C]"
                        : "border border-[#111315] bg-transparent text-[#111315] hover:bg-[#111315] hover:text-[#F7F6F2]"
                    }`}
                  >
                    Choose {ret.name}
                  </button>
                </article>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-[#0F3D3E] pl-3.5 font-mono text-[12px] leading-[1.6] text-[#535862]">
              Overage: KSh 2,500 per extra 1,000 AI chats, or connect your own API key for high-volume teams.
            </p>
          </div>
        )}
        </div>

        {/* Interactive Scope Estimator */}
        <div className="reveal mt-10 border border-[#DDD9CE] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                Quick Scope Estimator
              </p>
              <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[#111315]">
                Tick what your business needs to estimate your build
              </h3>
              <div className="mt-5 divide-y divide-[#ECE9E0] border-y border-[#ECE9E0]">
                {ESTIMATOR_OPTIONS.map((opt) => {
                  const checked = selectedIds.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className="flex cursor-pointer items-start justify-between gap-4 py-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOption(opt.id)}
                          className="mt-1 h-4 w-4 accent-[#0F3D3E]"
                        />
                        <div>
                          <span className="block text-[14px] font-medium text-[#111315]">
                            {opt.label}
                          </span>
                          <span className="block text-[12.5px] text-[#535862]">
                            {opt.detail}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[12px] text-[#535862]">
                        +KSh {(opt.minAdd / 1000).toFixed(0)}k
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#DDD9CE] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#535862]">
                  Estimated Investment
                </p>
                <p className="mt-2 font-mono text-[28px] font-medium tracking-[-0.03em] text-[#111315]">
                  KSh {minTotal.toLocaleString()} – {maxTotal.toLocaleString()}
                </p>
                <p className="mt-2 text-[13.5px] text-[#535862]">
                  Recommended tier:{" "}
                  <strong className="font-semibold text-[#0F3D3E]">
                    {recommendedTier}
                  </strong>
                </p>
                <p className="mt-3 text-[12.5px] leading-[1.55] text-[#6B7280]">
                  Optional Monthly Care + AI plans range from KSh 3,500/mo
                  (Starter Care) to KSh 8,500 – 12,000/mo (Growth + AI) and
                  KSh 18,000 – 25,000/mo (Pro Ops + AI).
                </p>
              </div>

              <button
                type="button"
                onClick={handleUseEstimate}
                className="mt-6 inline-flex h-11 w-full items-center justify-center bg-[#111315] px-5 text-[13.5px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#0F3D3E]"
              >
                Use this scope in project brief →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
