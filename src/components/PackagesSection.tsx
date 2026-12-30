"use client";

import { useState } from "react";
import { SERVICE_PACKAGES, STARTER_PACKAGE_OPTION } from "@/data/site";

interface PackagesSectionProps {
  onSelectScope: (packageLabel: string, prefillGoals: string) => void;
}

const PACKAGE_HOOKS: Record<string, string> = {"flagship-presence": "Take bookings and orders through a website built for your business.", "ai-lead-engine": "Reply to WhatsApp and Instagram customers before they go elsewhere.", "full-operations": "Spend less time on records and follow-ups, and keep track of payments."};

export function PackagesSection({ onSelectScope }: PackagesSectionProps) {
  const [showRetainer, setShowRetainer] = useState(false);

  return (
    <>
      {/* Legacy anchor: old #pricing links land on the unified packages section */}
      <span id="pricing" aria-hidden="true" className="block" />
      <section
        id="packages"
        className="relative scroll-mt-16 overflow-hidden bg-[#020203] pb-16 pt-20 text-white sm:pb-24 sm:pt-28 art-section art-lily"
      >
        {/* Subtle ambient vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(255,255,255,0.06),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
          {/* Enormous "Pricing" word positioned right behind the frosted glass card tops */}
          <div className="relative mt-2 sm:mt-4">
            <h2
              className="pointer-events-none select-none text-center font-sans text-[84px] font-bold leading-[0.82] tracking-[-0.045em] text-white sm:text-[148px] lg:text-[206px]"
              style={{ textShadow: "0 0 60px rgba(255,255,255,0.18)" }}
            >
              Pricing
            </h2>

            {/* Three frosted dark glass cards overlapping the lower half of "Pricing" */}
            <article
              aria-labelledby="starter-website-heading"
              className="relative z-20 mb-5 -mt-[34px] sm:-mt-[62px] lg:-mt-[88px] backdrop-blur-[28px] rounded-[26px] border border-white/[0.11] bg-gradient-to-b from-[#101012]/[0.78] via-[#09090B]/[0.96] to-[#050506] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_70px_-20px_rgba(0,0,0,0.88)] sm:p-7 lg:grid lg:grid-cols-12 lg:items-center lg:gap-7"
            >
              <div className="lg:col-span-3">
                <h3 id="starter-website-heading" className="text-[13.5px] font-medium tracking-[-0.01em] text-white/75">
                  Starter Website
                </h3>
                <p className="mt-3 font-sans text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] text-white xl:text-[27px]">
                  {showRetainer ? "KSh 3,000 / mo" : "KSh 20,000"}
                </p>
                <p className="mt-1.5 text-[12px] leading-[1.5] text-white/55">
                  {showRetainer
                    ? "Setup · one-time: KSh 20,000"
                    : "One-time setup + KSh 3,000 / mo"}
                </p>
                <p className="mt-3 text-[12.5px] leading-[1.5] text-white/80">
                  For businesses starting online: help new customers find you and message you on WhatsApp.
                </p>
              </div>

              <div className="mt-5 lg:col-span-6 lg:mt-0">
                <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-[13px] leading-[1.5] text-white/80 sm:grid-cols-2">
                  {[
                    "One page for phones and computers",
                    "Business name, logo and photos",
                    "Services or products with prices",
                    "Location, contacts and WhatsApp button",
                    "One revision round and launch help",
                    "Monthly: hosting, small updates and support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-white/55">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 space-y-1 border-t border-white/[0.08] pt-3 text-[12px] leading-[1.5] text-white/60">
                  <p>No AI, admin panel, online ordering, M-Pesa payments or database.</p>
                  <p>Standard web address included · Custom domain paid separately by you</p>
                </div>
              </div>

<div className="mt-5 lg:col-span-3 lg:mt-0">
                <button
                  type="button"
                  onClick={() =>
                    onSelectScope(
                      STARTER_PACKAGE_OPTION,
                      "I'd like to discuss the Starter Website package (KSh 20,000 setup + KSh 3,000/month): a one-page website with my business details and a WhatsApp button."
                    )
                  }
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-[#060608]/90 px-5 text-[13.5px] font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  Get my Starter Website quote
                </button>
                <p className="mt-3 text-center text-[12px] leading-[1.5] text-white/55">
                  KSh 10,000 deposit (50%)<br />
                  KSh 10,000 on launch (50%)
                </p>
              </div>
            </article>

            <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-5">
              {SERVICE_PACKAGES.map((pkg) => {
                const primaryPrice = showRetainer
                  ? pkg.retainerPrice
                  : pkg.setupPrice;
                const secondaryLabel = showRetainer
                  ? pkg.setupLabel + ": " + pkg.setupPrice
                    : "Monthly: " + pkg.retainerPrice;

                const cardTone = pkg.recommended
                  ? "border-white/[0.18] bg-gradient-to-b from-white/[0.10] via-[#0B0B0D]/80 to-[#060607]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_70px_-18px_rgba(0,0,0,0.9)]"
                  : "border-white/[0.11] bg-gradient-to-b from-white/[0.06] via-[#09090B]/80 to-[#050506]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_70px_-20px_rgba(0,0,0,0.88)]";

                const btnTone = pkg.recommended
                  ? "bg-white text-[#050506] font-semibold shadow-[0_0_28px_rgba(255,255,255,0.22)] hover:bg-white/90"
                  : "border border-white/[0.14] bg-[#060608]/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-white/30 hover:bg-white/[0.08]";

                return (
                  <article
                    key={pkg.id}
                    className={"group relative flex min-w-0 flex-col rounded-[26px] border backdrop-blur-[28px] transition-colors " + cardTone}
                  >
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[13.5px] font-medium tracking-[-0.01em] text-white/75">
                          {pkg.name}
                        </h3>
                        {pkg.recommended && (
                          <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white">
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="mt-3">
                        <p className="font-sans text-[24px] font-semibold leading-[1.15] tracking-[-0.035em] text-white sm:text-[26px] xl:text-[27px]">
                          {primaryPrice}
                        </p>
                        <p className="mt-1.5 font-mono text-[11.5px] text-white/60">
                          {secondaryLabel}
                        </p>
                      </div>

                      <p className="mt-3 text-[13px] leading-[1.5] text-white/85">{PACKAGE_HOOKS[pkg.id]}</p>
                      <div className="my-5 h-px w-full bg-white/[0.09]" />

                      <ul className="space-y-2.5">
                        {pkg.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[13px] leading-[1.5] text-white/70"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.07] text-[10px] text-white/90"
                            >
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-5 text-[12px] leading-[1.5] text-white/60"><div className="space-y-1 border-t border-white/[0.08] pt-4">
                        <p>For: {pkg.bestFor}</p>
                        <p>50% deposit · 50% on launch</p>
                        <p>Monthly fee includes AI usage</p>
                      </div></div>
                    </div>

                    <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                      <button
                        type="button"
                        onClick={() => onSelectScope(pkg.selectOption, pkg.goals)}
                        className={"inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-5 text-[13.5px] font-medium transition-all " + btnTone}
                      >
                        {pkg.cta}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>

          {/* Bottom bar: Setup / Monthly care toggle (left) + subtle note */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              role="switch"
              aria-checked={showRetainer}
              onClick={() => setShowRetainer((prev) => !prev)}
              className="inline-flex items-center gap-3 text-[13px] text-white/75 transition-colors hover:text-white"
            >
              <span
                className={"relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors " + (showRetainer ? "border-white bg-white" : "border-white/25 bg-white/15")}
              >
                <span
                  className={"inline-block h-4 w-4 rounded-full transition-transform " + (showRetainer ? "translate-x-[22px] bg-[#050506]" : "translate-x-1 bg-white")}
                />
              </span>
              <span>
                {showRetainer ? "Showing monthly care" : "Show monthly care"}
              </span>
            </button>

            <p className="text-[12.5px] text-white/60">
              Pay 50% to start · Test everything, then pay 50% on launch · M-Pesa or bank transfer
            </p>
          </div>
<p className="mt-3 text-[12px] leading-[1.5] text-white/55">
            Third-party costs, including domains, hosting, messaging or AI usage, are charged separately only where stated in your proposal.
          </p>
        </div>
      </section>
    </>
  );
}