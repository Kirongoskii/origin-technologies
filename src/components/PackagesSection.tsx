"use client";

import { useState } from "react";
import { SERVICE_PACKAGES } from "@/data/site";

interface PackagesSectionProps {
  onSelectScope: (packageLabel: string, prefillGoals: string) => void;
}

export function PackagesSection({ onSelectScope }: PackagesSectionProps) {
  const [showRetainer, setShowRetainer] = useState(false);

  return (
    <>
      {/* Legacy anchor: old #pricing links land on the unified packages section */}
      <span id="pricing" aria-hidden="true" className="block" />
      <section
        id="packages"
        className="relative scroll-mt-16 overflow-hidden bg-[#020203] pb-16 pt-20 text-white sm:pb-24 sm:pt-28"
      >
        {/* Subtle ambient vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(255,255,255,0.06),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
          {/* Top floating dark pill bar (inspired by Reference 4) */}
          <div className="flex justify-center">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] p-1.5 shadow-[0_0_30px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:gap-2.5 sm:px-2">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-[11px] font-semibold tracking-tight text-white"
              >
                OT
              </span>
              <nav
                aria-label="Packages quick links"
                className="flex items-center gap-3 px-1.5 text-[12px] text-white/55 sm:gap-5 sm:px-3 sm:text-[13px]"
              >
                <a href="#work" className="transition-colors hover:text-white">
                  Work
                </a>
                <a href="#packages" className="font-medium text-white">
                  Pricing
                </a>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
                <a href="#brief" className="hidden transition-colors hover:text-white sm:inline">
                  Contact
                </a>
              </nav>
              <a
                href="#brief"
                className="inline-flex shrink-0 items-center rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#050506] shadow-[0_0_20px_rgba(255,255,255,0.22)] transition-opacity hover:opacity-90 sm:px-4 sm:text-[12.5px]"
              >
                Book Audit
              </a>
            </div>
          </div>

          {/* Enormous "Pricing" word positioned right behind the frosted glass card tops */}
          <div className="relative mt-10 sm:mt-14">
            <h2
              className="pointer-events-none select-none text-center font-sans text-[84px] font-bold leading-[0.82] tracking-[-0.045em] text-white sm:text-[148px] lg:text-[206px]"
              style={{ textShadow: "0 0 60px rgba(255,255,255,0.18)" }}
            >
              Pricing
            </h2>

            {/* Three frosted dark glass cards overlapping the lower half of "Pricing" */}
            <div className="relative z-10 -mt-[34px] grid grid-cols-1 gap-5 sm:-mt-[62px] lg:-mt-[88px] lg:grid-cols-3 lg:gap-5">
              {SERVICE_PACKAGES.map((pkg) => {
                const primaryPrice = showRetainer
                  ? pkg.retainerPrice
                  : pkg.setupPrice;
                const secondaryLabel = showRetainer
                  ? pkg.setupLabel + ": " + pkg.setupPrice
                  : "Care retainer: " + pkg.retainerPrice;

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
                        <p className="mt-1.5 font-mono text-[11.5px] text-white/45">
                          {secondaryLabel}
                        </p>
                      </div>

                      <div className="my-6 h-px w-full bg-white/[0.09]" />

                      <ul className="space-y-3.5">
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

                      <p className="mt-6 border-t border-white/[0.08] pt-4 text-[12px] leading-[1.55] text-white/45">
                        Best for: {pkg.bestFor}
                      </p>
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

            <p className="text-[12.5px] text-white/45">
              One-time setup + optional monthly care · Prices in Kenyan Shillings
            </p>
          </div>

          {/* Centered hairline pill footer accent from Reference 4 */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px max-w-[180px] flex-1 bg-gradient-to-r from-transparent to-white/15" />
            <span className="rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-1 text-[11.5px] text-white/55">
              Plans
            </span>
            <span aria-hidden="true" className="h-px max-w-[180px] flex-1 bg-gradient-to-l from-transparent to-white/15" />
          </div>
        </div>
      </section>
    </>
  );
}